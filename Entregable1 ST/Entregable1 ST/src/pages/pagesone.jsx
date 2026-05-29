import Boxes from "../components/Boxes.jsx";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";

const Pagesone = function () {
  return (
    <main>
      <Sidebar />
      <section className="contenedorderecha"> 
        <Header />
        <div className="BoxesContainer">
          <Boxes />
          <Boxes />
          <Boxes />
        </div>
      </section>
    </main>
  );
};

export default Pagesone;