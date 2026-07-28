import { Page } from "../component/page.js";

export class KontakPage extends Page {
  renderContent() {
    return `
    <main>
      <h1>Hubungi Kami</h1>
      <p>Email: yadikasoreangoficial@gmail.com</p>
      <p>Telepon: (+62) 098-765-432</p>
    </main>;
    `;
  }
}
