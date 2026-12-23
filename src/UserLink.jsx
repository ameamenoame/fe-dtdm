import { Link } from "react-router";

const UserLink = ({name, id, openInNewTab=false}) => {
	return (
		<Link target={openInNewTab ? "_blank" : ""} to={"/user/" + id}>{name}</Link>
	);
}

export default UserLink;
