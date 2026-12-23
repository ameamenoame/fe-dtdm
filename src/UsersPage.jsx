import { getPatients } from "./urls";
import UserCard from "./UserCard";
import {useState, useEffect} from 'react';
import UserLink from "./UserLink";
import { get_role_text } from "./utils";

export const UserSearchBox = ({searchedUsers, setSearchedUsers, onAddUserCallback, btnText="Thêm", disabled}) => {
	const [searchText, setSearchText] = useState('');

	const _getUsersWithName = async () => {
		const res = await getPatients(searchText);
		setSearchedUsers(res.data.data);
	};

	return (
		<>
			<div class="input-group">
				<input type="text" class="form-control" id="user-search-box" placeholder="Nhập tên bệnh nhân"
					value={searchText}
					onChange={({ target }) => setSearchText(target.value)}
				/>
				<div class="input-group-append">
					<button type="submit" class="btn btn-primary z-0" onClick={_getUsersWithName}>
						<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-search"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6 -6" /></svg>
					</button>
				</div>
			</div>

			<div class="mt-3">
				{
					searchedUsers.map((val) => {
						return (
							<div key={val.id} class="w-100 input-group justify-content-center align-items-center mb-3 border rounded" >
								<div class="w-75">
									<UserCard username={val.username} name={val.name}></UserCard>
								</div>
								<div class="input-group-append w-25 h-100">
									<button onClick={(e) => {
										e.preventDefault();
										onAddUserCallback(val);
									}} type="button" class="btn w-100 h-100 btn-primary">{btnText}</button>
								</div>
							</div>
						);
					})
				}
			</div>

		</>



	);
}

export const UsersList = ({ users = [] }) => {
	return (
		<div class="table-responsive">
			<table class="table table-striped table-hover">
				<thead>
					<tr>
						<th scope="col">#</th>
						<th scope="col">Ten</th>
						<th scope="col">Tuoi</th>
						<th scope="col">Gioi tinh</th>
						<th scope="col">SDT</th>
						<th scope="col">Email</th>
						<th scope="col">Vai trò</th>
					</tr>
				</thead>
				<tbody>
					{
						users.map((val, i) => {
							return (
								<tr key={val.id}>

									<th scope="row">{i + 1}</th>
									<td>
										<UserLink name={val.name} id={val.id}></UserLink>
									</td>
									<td>{val.age}</td>
									<td>{val.sex}</td>
									<td>{val.phone}</td>
									<td>{val.email}</td>
									<td>{get_role_text(val.role)}</td>
								</tr>
							);
						})
					}
				</tbody>
			</table>
		</div>
	)
};

const UsersPage = () => {
	const [users, setUsers] = useState([]);

	useEffect(() => {
		const _getUsers = async () => {
			const res = await getPatients('');
			setUsers(res.data.data);
		}
		_getUsers();
	}, []);

	return (
		<div class="mt-3 p-5 bg-light">
			<h1 class="lead fw-bold">Bệnh nhân</h1>
			<hr></hr>
			<UsersList users={users}></UsersList>
		</div>
	)
};

export default UsersPage;