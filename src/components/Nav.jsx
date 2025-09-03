import { NavLink } from "react-router"

export default function Nav() {
  return (
    <div className="flex items-center justify-between gap-20">
        <NavLink className="text-sm">Features</NavLink>
        <NavLink className="text-sm">How it Works</NavLink>
        <NavLink to="/contact-us" className="text-sm">Contact Us</NavLink>
    </div>
  )
}