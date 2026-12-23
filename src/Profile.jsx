import { useState, useContext, useEffect } from "react";
import { clearUserFromLocalStorage } from "./Login";
import { useNavigate } from "react-router";
import { UserContext } from "./contexts";
import { unsetAccessToken } from "./urls";
import { getUserDetail } from "./urls";
import { get_role_text, is_response_ok, alert_user } from "./utils";

const Profile = () => {
	const {user, setUser, setLoggedIn, setRole} = useContext(UserContext);
	const navigate = useNavigate();

	const logout = () => {
		console.log("LOGOUT");
		setUser({username:'', access: null, refresh: null, role: 0, name:''});
		setRole(0);
		setLoggedIn(false);
		clearUserFromLocalStorage();
		unsetAccessToken();
		navigate("/");
	};

	const [profile, setProfile] = useState({...user});

	useEffect(() => {
		const foo = async () => {
			if (user.id === undefined) return;
			const res = await getUserDetail(user.id);
			if (is_response_ok(res)) {
				setProfile(res.data.data);
			} else {
				alert_user("could not get own user data");
			}
		}
		foo();
	}, [user]);

	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="lead fw-bold">{profile.name}</h1>
			<hr />
			<div>
				<p>Username: {profile.username}</p>
				<p>Vai trò: {get_role_text(profile.role)}</p>
			</div>
			<button type="button" class="btn align-self-end btn-danger" onClick={logout}>Đăng xuất</button>
		</div>
	);
};

export default Profile;