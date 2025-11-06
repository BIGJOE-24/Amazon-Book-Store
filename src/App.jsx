import { BookList } from "./BookList";

function App() {
  const name = "Bigjoe";

  return (
    <section className="py-10">
      <h1 className="text-center mb-16 mt-8 text-[40px] capitalize font-semibold">
        My Favourite Book
      </h1>
      <BookList
        title="The Great Gatsby"
        author="Emmanuel Joel"
        price={10.99}
        name={name}
      />
    </section>
  );
}

export default App;

//To do named export, BookList as Books
// change the component name to <Books />

//Time - 00:41:24
