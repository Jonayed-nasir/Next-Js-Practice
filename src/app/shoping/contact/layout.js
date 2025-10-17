import React from 'react';
import Link from 'next/link';
export default function layout({ children }) {
  return (
    <div>
      <nav>
        <ul className="flex gap-6 m-5">
          <li className="text-2xl">
            <Link href="/">Tisart</Link>
          </li>
          <li className="text-2xl">
            <Link href="/shoping">shu</Link>
          </li>
          <li className="text-2xl">
            <Link href="/shoping/contact">smart woyas</Link>
          </li>
        </ul>
      </nav>
      {children}
    </div>
  );
}
