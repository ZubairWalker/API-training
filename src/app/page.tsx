import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <> 

    <div className="px-20 py-5">
      <h1 className="text-2xl text-orange-500 mt-5 mb-5">Homepage</h1>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nihil optio
        quia recusandae aliquam in sint libero! Commodi, tenetur sapiente. Velit
        animi nesciunt dicta voluptatum et quibusdam pariatur tenetur nobis ex
        dignissimos eum quam necessitatibus minus soluta, totam, molestias
        possimus, odio debitis dolore? Eum libero dolores et minus reprehenderit
        incidunt temporibus?
      </p>
      <br />
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut laudantium
        deserunt illum quos, explicabo voluptate alias officia fuga! Maiores,
        facere? Optio velit temporibus ducimus earum molestiae excepturi, quam
        ex at maxime dignissimos laborum delectus quae vel libero dolorum,
        aspernatur tempore neque culpa officiis. Aspernatur consequuntur maiores
        est laborum voluptatibus harum.
      </p>
      <Link href="/components/ninjas" className="text-blue-500 underline">
        See Ninja Listing
      </Link>
    </div>
    </>
  );
}
