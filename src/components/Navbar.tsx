"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let last = window.scrollY;
    window.addEventListener("scroll", () => {
      const current = window.scrollY;
      setShow(current < last);
      last = current;
    });
  }, []);

  return (
    <div className={`fixed w-full bg-secondary z-50 transition-all ${show ? "top-0" : "-top-24"}`}>
      <div className="flex justify-between p-6 text-primary">
        <h3>Dr. Maya Reynolds</h3>
        <div className="flex gap-6">
          <span>Blog</span>
          <span>Contact</span>
        </div>
      </div>
    </div>
  );
}
