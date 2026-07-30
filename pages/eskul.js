import { Page } from "../component/page.js";

export class EskulPage extends Page {
  renderContent() {
    return `
  <mian>
  <h1>Daftar eskull YASOR</h1>
  <ul>
    <li>Pramuka</li>
    <li>Paskibra</li>
    <li>futsal</li>
    <li>basket</li>
    <li>bahasa inggris</li>
    <li>bahasa jepang</li>
    <li>DLL</li>
    <p>untuk info selengkapnya kalian bisa liat langsung ke sekolah kami.</p>
  </ul>
  </mian>
  `;
  }
}
