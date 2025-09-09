// Card.tsx
interface Props{
  body: string;
}
function Card(props: Props) {
  const{body} = props
  return (
    <div
      className="card"
      style={{
        width: "350px",
      }}
    >
      <div className="card-body">
        <CardBody title={"hola mundo"} text={"estamos dentro del card body"}/>
      </div>
    </div>
  );
}

export default Card;

// CardBody.tsx
interface CardBodyprops {
  title:string
  text?:string
}

export function CardBody(props: CardBodyprops) {
  const{title, text}= props;
  return (
    <>
      <h5 className="card-title">{title}</h5>
      <p className="card-text">{text}
        {/* Some quick example text to build on the card title and make up the bulk of the card's content. */}
      </p>
      {/* <a href="#" className="btn btn-primary">Go somewhere</a> */}
    </>
  );
}