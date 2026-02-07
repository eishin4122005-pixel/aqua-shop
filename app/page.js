import Image from "next/image";
import Login from "./login/page";
import RegisterPage from "./register/page";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <main className="ocean-container">
        <h1 style={{ textAlign: "center",paddingTop: "48px"}}>
          🌊Welcome To The Ocean Shop🌊
        </h1>
        <Login/>
      </main>
    </div>
  );
}
