import { Book } from "./Book";
import { books } from "./data";

export const BookList = () => {  
  // console.log(props);

  // props = {name: "Bigjoe"}
  // const {name} = props;
  console.log(name);
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-[2rem] auto-rows-[250px] w-[90%] max-w-[860px] mx-auto">
      {
        books.map((book) => {
          // console.log(book);
          // return <Book book={book} />
          return <Book key={book.id} {...book} />;
        }) 
      }
    </section>
  );
};
 

//We can destructure the props since its an object ({title, author, price}) - console.log(title, author, price) i.e line 3 & 4

