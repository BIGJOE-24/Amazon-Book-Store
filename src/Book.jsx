export const Book = ({id, title, author, img}) => {  
  // console.log(name);

  return (
    <article className="text-center bg-white shadow-md rounded-lg p-3 relative">
      <img src={img} alt={title} className="w-full object-contain h-[70%]" />
      <p className="text-base font-semibold my-[10px]">{title}</p>
      <h5 className="text-xs font-semibold">{author}</h5>
      <span className="bg-[#c35600] text-sm font-semibold text-white w-[30px] h-[30px] flex items-center justify-center absolute top-0 left-0 rounded-tl-[7px] rounded-br-[7px]">#{1}</span>
      {/* <p>{name}</p> */}
    </article>
  );
};

export default Book;

//To do named export,
//  we do export default Book;   Remove the export at the top