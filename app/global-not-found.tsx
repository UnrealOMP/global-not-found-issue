import Link from "next/link";

export default function GlobalNotFound() {
   return (
      <html>
         <body>
            <p>Not found</p>
            <Link href="/">Go home</Link>
         </body>
      </html>
   );
}
