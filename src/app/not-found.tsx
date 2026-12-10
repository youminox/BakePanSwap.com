import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-display text-6xl font-extrabold text-[#c85a32]">404</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-[#1e1612]">
        Pan Guide Not Found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[#66584f]">
        The baking pan conversion page you are looking for has moved or does not exist. Use our
        pan calculator on the home page instead.
      </p>
      <Link href="/" className="btn btn-primary mt-6">
        Back to BakePanSwap.com
      </Link>
    </div>
  );
}
