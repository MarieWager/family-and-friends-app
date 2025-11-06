import Link from "next/link";
import Image from "next/image";

const PetList = () => {
  return (
    <section>
      <Link href={"/detalje"}>
        <div>
          <Image loading="eager" alt="cat" src="https://placecats.com/neo/300/200" width={300} height={200} className=""></Image>
        </div>
      </Link>
    </section>
  );
};

export default PetList;
