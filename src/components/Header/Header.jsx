import { Link } from "react-router";

const Header = () => {
  return (
    <header>
      <Link to={"/"}>Home</Link>
      <br />
      <Link to={"/admin"}>Admin</Link>
    </header>
  )
}

export default Header