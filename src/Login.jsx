import { useState } from 'react';
import { login, setAccessToken } from './urls';
import { useContext } from 'react';
import { useNavigate } from 'react-router';
import { UserContext } from './contexts';
import { alert_user } from './utils';


function saveToLocalStorage(username, access, id) {
	localStorage.setItem('username', username);
	localStorage.setItem('access_token', access);
	localStorage.setItem('id', id);
	// localStorage.setItem('refresh', refresh);
}

export function getUserFromLocalStorage() {
	const username = localStorage.getItem('username');
	if (username === null) return null;
	return { 
		username: username,
		access_token: localStorage.getItem('access_token'),
		id: parseInt(localStorage.getItem('id')),
		// refresh: localStorage.getItem('refresh')
	};
}

export function clearUserFromLocalStorage() {
	localStorage.clear();
}

const LoginPage = () => {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');

	const {setUser, setLoggedIn, setRole} = useContext(UserContext);
	const navigate = useNavigate();

	const _onLogin = () => {
		login(username, password).then((res) => {
			console.log("result")
			if (res.data.data == null) {
				alert_user("Failed login");
				return
			}
			saveToLocalStorage(username, res.data.data.access_token, res.data.data.id);
			setUser({
				username: username,
				access_token: res.data.data.access_token,
				id: res.data.data.id,
				name: res.data.data.name
			});
			setRole(res.data.data.role);
			setLoggedIn(true);
			setAccessToken(res.data.data.access_token);
			navigate("/");
		});
	}

	return (
		<div class="w-25 container mt-5 page-panel">
			<h1 class="lead fw-bold">Đăng nhập</h1>
			<form class="input-group d-flex flex-column w-100" onSubmit={(e) => {
				e.preventDefault();
				_onLogin();
			}} >
				<label for="username-input" class="form-label">Username</label>
				<input id="username-input" required type="text" class="form-control w-100" placeholder="Username" 
				pattern='[A-Za-z0-9_\-]{3,10}'
				name="username"
				value={username}
				onChange={
					({target}) => setUsername(target.value)
				}
				/>
				<label for="password-input" class="form-label">Password</label>
				<input id="password-input" required type="password" class="form-control w-100" placeholder="パスワード" 
				name="password"
				value={password}
				onChange={
					({target}) => setPassword(target.value)
				}
				/>
				<button type="submit" class="btn btn-primary mt-3 w-100" >Đăng nhập</button>
			</form>
		</div>
	)
}

export default LoginPage;