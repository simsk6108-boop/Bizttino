// In CI on Linux, the Android icon step needs Pillow; install it if missing.
import { execSync } from "node:child_process";
if (process.env.CI && process.platform === "linux") {
  try {
    execSync("python3 -c \"from PIL import Image\"", { stdio: "ignore" });
  } catch {
    try {
      execSync("python3 -m pip install --quiet --break-system-packages pillow", { stdio: "inherit" });
    } catch {
      console.warn("Pillow install failed; Android icon step may fail");
    }
  }
}
