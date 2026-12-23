import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getPrescriptionsTo, getUserDetail } from "./urls";
import { alert_user, get_role_text, is_response_ok } from "./utils";
import { PrescriptionList } from "./PrescriptionListPage";

const UserDetail = (props) => {
	const [pres, setPres] = useState([]);

	useEffect(() => {
		const _getPres = async () => {
			if (props.user.id === undefined) return;
			const res = await getPrescriptionsTo(props.user.id);
			console.log("res")
			console.log(res.data);
			if (is_response_ok(res)) {
				setPres(res.data.data);
			} else {
				alert_user("Khong the lay danh sach don thuoc");
			}
		}
		_getPres();
	}, [props]);

	return (
		<div>
			<div class="">
				<div class="row w-100">
					<div class="col-6">
						<p>Tên: {props.user.name}</p>
					</div>
					<div class="col-6">
						<p>Tuổi: {props.user.age}</p>
					</div>
				</div>
				<div class="row w-100">
					<div class="col-6">
						<p>Giới tính: {props.user.sex}</p>
					</div>
				</div>
				<div class="row w-100">
					<div class="col-6">
						<p>SDT: {props.user.phone}</p>
					</div>
					<div class="col-6">
						<p>Email: {props.user.email}</p>
					</div>
				</div>
				<div class="row w-100">
					<div class="col-12">
						<p>Vai trò: {get_role_text(props.user.role)}</p>
					</div>
				</div>
			</div>
			<div>
				<h1 class="lead fw-bold">Phiếu khám bệnh</h1>
				<hr></hr>
				<PrescriptionList pres={pres}></PrescriptionList>
			</div>
		</div>
	)
}

const UserDetailPage = () => {
	const params = useParams();

	const id = params.id;
	
	const [userData, setUserData] = useState({});

	useEffect(() => {
		const _getUser = async () => {
			const res = await getUserDetail(id);
			if (is_response_ok(res)) {
				setUserData(res.data.data);
			} else {
				alert_user("Could not get user data: " + res.data.error);
			}
		};
		_getUser();
	}, []);

	return (
		<div class="page-panel mt-2 p-5">
			<h1 class="fw-bold lead">{userData.name}</h1>
			<hr></hr>
			<UserDetail user={userData}></UserDetail>
		</div>
	)
};

export default UserDetailPage;
