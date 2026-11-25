import "../globals.css"

import RequestForm from "../components/RequestForm";

export default function Form() {
  return (
    <section>
      <h2 className="text-center mb-[15px] font-bold">Сторінка заявки</h2>
      <RequestForm />
    </section>
  );
}
