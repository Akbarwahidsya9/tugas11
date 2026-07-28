import { AboutPage } from "./pages/about.js";
import { HomePage } from "./pages/home.js";
import { KontakPage } from "./pages/kontak.js";

//daftar rute: pemetaan dari path ke class page yang sesuai
export const routes = {
  "/home": HomePage,
  "/about": AboutPage,
  "/kontak": KontakPage,
};

export function router() {
  //ambil path saat ini dari hash URL, contoh: "#/about" -> "/about"
  let path = window.location.hash.replace("#", "");

  //kalu kosong (baru buka web), default arahkan ke "/home"
  if (path === "") {
    path = "/home";
  }

  //cari class page yang cocok, kalau tidak ketemu tampilkan halaman "/home"
  const pageClass = routes[path] || HomePage;

  //buat instance dari class page tersebut, lalu render ke #app
  const page = new pageClass();
  document.getElementById("app").innerHTML = page.render();
}
