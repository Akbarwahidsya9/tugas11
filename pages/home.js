import { Page } from "../component/page.js";

export class HomePage extends Page {
  renderContent() {
    return `
    <main>
      <h1>Selamat Datang di SMK Yadika Soreang</h1>
      <p>SMK Yadika Soreang adalah sekolah menengah kejuruan yang berfokus pada pengembangan keterampilan dan karakter siswa.</p>
    </main>
    `;
  }
}
