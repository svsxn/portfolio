import Header from "./header";
import Form from "./form";
import Footer from "./footer";

export default function Card() {
  return (
    <div className="bg-card/70 border-border/50 rounded-2xl border p-5 shadow-xl backdrop-blur-md sm:p-6 md:w-100">
      <Header />
      <Form />
      <Footer />
    </div>
  );
}
