/**
 * Bantay: M.K. Muere's guard seal, printed in the browser console.
 * One file, no dependencies, shared by chibimuere.com and its subdomains:
 *   <script src="/bantay.js" defer></script>
 * All four Baybayin letters (ba, n, ta, y) always appear together.
 */
(() => {
  const FONT = 'ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace';
  const SIZE = 10;
  const COLUMNS = 50;
  const ROWS = 25; // a braille cell is 2x4 dots, so 50 by 25 cells is a square of dots
  const SEAL = `
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣀⣤⣤⣴⣶⣶⣶⣶⣤⣤⣄⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣤⣴⣶⣿⣿⣿⠿⠿⠿⠿⠿⠿⠿⣿⣿⣿⣿⣿⣿⣶⣦⣄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣤⣶⣿⣿⠿⠛⣋⣩⣤⣴⣶⣶⣶⣶⣶⣶⣶⣦⣤⣌⣉⡙⠛⠿⣿⣿⣿⣷⣄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⣠⣴⣿⣿⣿⠟⢋⣠⣶⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣶⣤⡉⠻⣿⣿⣿⣦⡀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣠⣾⣿⣿⡿⠋⣠⣶⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣌⠻⣿⣿⣿⣦⡀⠀⠀⠀⠀⠀
⠀⠀⠀⣠⣾⣿⣿⡿⢋⣴⣿⣿⣿⣿⡿⠟⠉⠁⣀⡀⠉⠻⣿⣿⣿⣿⣿⡿⠛⠉⠀⠀⠀⠉⠛⢿⣿⣿⣿⣧⡈⢻⣿⣿⣿⣆⠀⠀⠀⠀
⠀⠀⣴⣿⣿⣿⠏⣠⣿⣿⣿⣿⣿⠟⠀⣠⣾⣿⣿⣿⣷⡄⠈⢿⣿⣿⡟⠁⣠⣾⣷⠀⠈⣷⣄⠀⢻⣿⣿⣿⣿⣆⠙⣿⣿⣿⣧⡀⠀⠀
⠀⣼⣿⣿⣿⠏⣰⣿⣿⣿⣿⣿⡏⠀⣼⣿⣿⣿⣿⣿⣿⣿⠀⢸⣿⣿⠁⢠⣿⣿⣇⠀⠐⣿⣿⡆⠀⣿⣿⣿⣿⣿⣧⠘⣿⣿⣿⣷⡀⠀
⢰⣿⣿⣿⡟⢠⣿⣿⣿⣿⣿⣿⠁⠀⣿⣿⣿⡿⢿⣿⣿⡿⠀⢸⣿⣿⠀⢸⣿⣿⡏⠀⠠⣿⣿⡇⠀⣿⣿⣿⣿⣿⣿⣇⠸⣿⣿⣿⣧⠀
⢸⣿⣿⣿⠃⣾⣿⣿⣿⣿⣿⣿⣧⠀⠉⠉⠁⢀⠀⠉⠉⠁⣠⣿⣿⣿⡄⠈⣿⣿⠟⠀⢀⣿⣿⠃⢀⣿⣿⣿⣿⣿⣿⣿⡄⢻⣿⣿⣿⡄
⢿⣿⣿⡟⢠⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣶⣿⣿⣿⣶⣶⣿⣿⣿⣿⣿⣷⣶⣿⣿⣤⠐⢻⣿⣿⣶⣾⣿⣿⣿⣿⣿⣿⣿⣷⠘⣿⣿⣿⡇
⢸⣿⣿⡇⣸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣀⠀⢀⣸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡄⣿⣿⣿⡇
⢸⣿⣿⠀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠿⠿⠿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣦⣾⣿⣿⣿⡿⠿⢿⣿⣿⣿⣿⣿⣿⡇⢸⣿⣿⡇
⠈⣿⣿⡄⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠟⠋⠁⣀⣠⣤⣄⡀⠈⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠁⢀⣤⡀⠘⣿⣿⣿⣿⣿⠇⣼⣿⣿⠁
⠀⢻⣿⣇⠸⣿⣿⣿⣿⡿⠁⢹⡿⠋⠀⣠⣶⣿⣿⣿⣿⣿⣿⡀⠈⠉⠉⠉⢻⣿⣿⣿⣿⠟⠀⡀⠉⠉⠀⣰⣿⣿⣿⣿⣿⠀⣿⣿⡟⠀
⠀⠸⣿⣿⡄⢻⣿⣿⣿⣷⣄⡀⠀⢀⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡟⠀⣸⣿⣿⣿⠋⠀⣴⣿⣷⣶⣿⣿⣿⣿⣿⣿⡇⣸⣿⣿⠃⠀
⠀⠀⢻⣿⣿⡀⢻⣿⣿⣿⣿⠃⢀⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡇⠀⣿⣿⠟⠁⢠⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⡟⢠⣿⣿⡏⠀⠀
⠀⠀⠘⣿⣿⣷⡀⢻⣿⣿⣿⡀⣸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣄⠀⢀⣠⣴⠿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡟⢀⣿⣿⡿⠀⠀⠀
⠀⠀⠀⠹⣿⣿⣿⣄⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡟⠉⠀⠈⢻⣿⣿⣿⣿⣿⣿⠏⣠⣿⣿⡿⠁⠀⠀⠀
⠀⠀⠀⠀⠹⣿⣿⣿⣦⡈⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣀⣼⣿⣿⣿⣿⣿⠟⢁⣼⣿⣿⡿⠁⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠙⣿⣿⣿⣿⣦⣈⠛⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠟⢁⣴⣿⣿⣿⠏⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠈⠛⢿⣿⣿⣿⣷⣦⣈⠛⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠿⠿⠛⢋⣡⣾⣿⣿⡿⠛⠁⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⠻⢿⣿⣿⣷⣦⣤⣉⡙⠛⠛⠛⠛⠛⠛⣋⣉⣉⣩⣤⣤⣶⣶⣿⣿⣿⣿⠟⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⠿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠿⠛⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠛⠿⠿⠿⠿⠿⠿⠿⠿⠛⠛⠋⠉⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀`.slice(1);

  // Braille glyph widths differ by device, so measure one row and set the line height to match.
  function lineHeight() {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return SIZE * 1.2;
    ctx.font = `${SIZE}px ${FONT}`;
    return ctx.measureText("\u28FF".repeat(COLUMNS)).width / ROWS || SIZE * 1.2;
  }

  function print() {
    try {
      console.log(
        `%c${SEAL}`,
        `color: #ff2a4f; font-family: ${FONT}; font-size: ${SIZE}px; line-height: ${lineHeight().toFixed(2)}px`
      );
    } catch {
      // A signature should never break the page.
    }
  }

  window.bantay = { print };
  print();
})();
