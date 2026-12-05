param([string]$Out = "flick", [int]$X = 0, [int]$Y = 0, [int]$W = 2560, [int]$H = 1440, [int]$N = 200, [int]$GapMs = 0, [string]$Signal = "", [double]$Thresh = 1.5, [int]$Keep = 14)
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing @"
using System; using System.Drawing; using System.Drawing.Imaging; using System.Runtime.InteropServices;
public class Flk {
  [DllImport("user32.dll")] static extern IntPtr GetDC(IntPtr h);
  [DllImport("user32.dll")] static extern int ReleaseDC(IntPtr h, IntPtr dc);
  [DllImport("gdi32.dll")] static extern bool BitBlt(IntPtr d, int x, int y, int w, int h, IntPtr s, int sx, int sy, uint rop);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  public static Bitmap Grab(int x, int y, int w, int h) {
    Bitmap bmp = new Bitmap(w, h, PixelFormat.Format32bppRgb);
    using (Graphics g = Graphics.FromImage(bmp)) { IntPtr s = GetDC(IntPtr.Zero); IntPtr d = g.GetHdc(); BitBlt(d, 0, 0, w, h, s, x, y, 0x00CC0020 | 0x40000000); g.ReleaseHdc(d); ReleaseDC(IntPtr.Zero, s); }
    return bmp;
  }
  // sampled grid of luminance values
  public static byte[] Sample(Bitmap bmp, int step) {
    BitmapData bd = bmp.LockBits(new Rectangle(0, 0, bmp.Width, bmp.Height), ImageLockMode.ReadOnly, PixelFormat.Format32bppRgb);
    int cols = bmp.Width / step, rows = bmp.Height / step; byte[] o = new byte[cols * rows];
    byte[] row = new byte[bd.Stride];
    for (int r = 0; r < rows; r++) {
      Marshal.Copy(new IntPtr(bd.Scan0.ToInt64() + (long)(r * step) * bd.Stride), row, 0, bd.Stride);
      for (int c = 0; c < cols; c++) { int i = c * step * 4; o[r * cols + c] = (byte)((row[i] + row[i + 1] * 2 + row[i + 2]) / 4); }
    }
    bmp.UnlockBits(bd); return o;
  }
  public static double Diff(byte[] a, byte[] b) { long s = 0; for (int i = 0; i < a.Length; i++) s += Math.Abs(a[i] - b[i]); return (double)s / a.Length; }
  public static double Changed(byte[] a, byte[] b) { int n = 0; for (int i = 0; i < a.Length; i++) if (Math.Abs(a[i] - b[i]) > 12) n++; return 100.0 * n / a.Length; }
}
"@
[Flk]::SetProcessDPIAware() | Out-Null
if ($Signal) { Set-Content -Path $Signal -Value go }
$sw = [System.Diagnostics.Stopwatch]::StartNew()
$frames = New-Object System.Collections.ArrayList
$times = @()
for ($i = 0; $i -lt $N; $i++) {
  [void]$frames.Add([Flk]::Grab($X, $Y, $W, $H)); $times += $sw.ElapsedMilliseconds
  if ($GapMs -gt 0) { Start-Sleep -Milliseconds $GapMs }
}
$prev = $null; $saved = 0; $lines = @()
for ($i = 0; $i -lt $N; $i++) {
  $s = [Flk]::Sample($frames[$i], 8)
  if ($prev -ne $null) {
    $d = [Flk]::Diff($prev, $s); $c = [Flk]::Changed($prev, $s)
    if ($d -ge $Thresh -or $c -ge 2) {
      $lines += ("{0,5}ms  frame {1,3}  diff {2,6:N2}  changed {3,5:N1}%" -f $times[$i], $i, $d, $c)
      if ($saved -lt $Keep) {
        $small = New-Object System.Drawing.Bitmap ([int]($W / 3)), ([int]($H / 3))
        $g = [System.Drawing.Graphics]::FromImage($small); $g.DrawImage($frames[$i], 0, 0, $small.Width, $small.Height); $g.Dispose()
        $small.Save(("{0}-{1:D3}-{2}ms.png" -f $Out, $i, $times[$i]), [System.Drawing.Imaging.ImageFormat]::Png); $saved++; if ($times[$i] -gt 1000) { $frames[$i].Save(("{0}-{1:D3}-full.png" -f $Out, $i), [System.Drawing.Imaging.ImageFormat]::Png); $frames[$i-1].Save(("{0}-{1:D3}-full.png" -f $Out, ($i-1)), [System.Drawing.Imaging.ImageFormat]::Png) }
      }
    }
  }
  $prev = $s
}
"frames $N over $($times[-1])ms"
$lines
