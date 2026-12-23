import { useState, useEffect } from "react";
import { getCheckups, getCheckup, createCheckup, updateCheckup, deleteCheckup } from "./urls";
import { UsersList } from "./UsersPage";
import { CheckupList } from "./CheckupListPage";
import { CheckupEditor } from "./CheckupCreatePage";
import { Link, useNavigate, useParams } from "react-router";
import { alert_user, get_server_timestamp, get_user_ids, role_can_write, to_input_date_value } from "./utils";
import { UserSearchBox } from "./UsersPage";
import { useContext } from "react";
import { UserContext } from "./contexts";

export const CheckupListDetail = () => {
	const params = useParams();

	const [editMode, setEditMode] = useState(false);

	const [addedUsers, setAddedUsers] = useState([]);
	const [searchedUsers, setSearchedUsers] = useState([]);
	const [checkupDate, setDate] = useState('');

	const {role} = useContext(UserContext);

	const toggleEdit = async () => {
		const current = editMode;
		setEditMode(!current);
		if (current === false) {
			const res = await getCheckup(params.id);
			setAddedUsers(res.data.users_added);
			setDate(to_input_date_value(res.data.date));
		}
	};

	const editCheckupList = async () => {
		const res = await updateCheckup(params.id, get_server_timestamp(checkupDate), get_user_ids(addedUsers));
		console.log("update res");
		console.log(res);
		alert("Update successful");
		window.location.reload();
	};

	const navigate = useNavigate();

	const _onDeleteCheckup = async () => {
		const res = await deleteCheckup(params.id);
		alert("Xoa thanh cong");
		navigate("/checkup")
	}

	return (
		<div class="container bg-light p-5">
			{
				role_can_write(role) ? (
					<>
					<div class="w-100 text-end">
						<button type="button" class="btn-primary btn" onClick={toggleEdit}>Sửa</button>
						<button type="button" class="btn-danger btn ms-3" onClick={_onDeleteCheckup}>Xoá</button>
					</div>
					<hr></hr>
					</>
				) : <></>
			}
			{
				(() => {
					if (!editMode)
						return <CheckupList id={params.id}></CheckupList>;
					return <CheckupEditor
						addedUsers={addedUsers}
						searchedUsers={searchedUsers}
						checkupDate={checkupDate}
						setAddedUsers={setAddedUsers}
						setSearchedUsers={setSearchedUsers}
						setDate={setDate}
						callback={editCheckupList}
						editMode
					></CheckupEditor>
				})()
			}

		</div>
	);

}

export const CheckupPage = () => {
	const [tab, setTab] = useState(null);
	const [lists, setLists] = useState([]);

	const {user, role} = useContext(UserContext);

	const showList = () => {
		const getLists = async () => {
			const res = await getCheckups();
			setLists(res.data.data);

			setTab(
				<div class="d-flex flex-column">
					{lists.map((val, i) => {
						return (
							<CheckupList key={val.id} id={val.id}></CheckupList>
						);
					})}
				</div>
			);
		};
		getLists();
	}

	const showCreateCheckupTab = () => {
		setTab(
			<CreateCheckupTab></CreateCheckupTab>
		);
	};

	return (
		<div class="row mt-3" >
			<div class="col-4 d-flex flex-column">
				<button type="button" class="mb-3 btn btn-secondary w-100" onClick={showList}>Xem lịch khám</button>
				{
					role_can_write(role) ? (
						<button type="button" class="mb-3 btn btn-secondary w-100" onClick={showCreateCheckupTab}>Tạo lịch khám</button>
					) : <></>
				}
			</div>
			<div class="col-8 border p-5 pt-2 bg-light">
				{tab}
			</div>
		</div>
	);
}
