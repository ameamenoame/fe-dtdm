import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { get_money_text } from "./utils";
import { role_can_write } from "./utils";
import { deleteBill, getBill } from "./urls";
import { alert_user } from "./utils";
import { useContext } from "react";
import { UserContext } from "./contexts";
import { is_response_ok } from "./utils";
import UserLink from "./UserLink";

const BillDetail = ({id, checkup_fee, prescription_fee, billed_to, created_by, total}) => {
	return (
		<div>
			<p>Mã: {id}</p>
			{
				billed_to ? (
					<p>Bệnh nhân: <UserLink name={billed_to.name} id={billed_to.id}></UserLink></p>
				) : <></>
			}
			{
				created_by ? (
					<p>Người tạo: {created_by.name}</p>
				) : <></>
			}
			<p>Phí khám: {get_money_text(checkup_fee)}</p>
			<p>Phí thuốc: {get_money_text(prescription_fee)}</p>
			<p>Tổng giá: {get_money_text(total)}</p>
		</div>
	);
};

const BillDetailPage = () => {
	const [bill, setBill] = useState({});
	const params = useParams();

	const id = params.id;

	const {user, role} = useContext(UserContext);

	useEffect(() => {
		const _getBill = async () => {
			const res = await getBill(id);
			if (is_response_ok(res)) {
				setBill(res.data.data);
			} else {
				alert_user("Không thể tìm thấy hóa đơn");
			}
		};
		_getBill();
	}, []);
	
	const navigate = useNavigate();

	const _deleteBill = async () => {
		const res = await deleteBill(bill.id);
		if (is_response_ok(res)) {
			alert_user("Xóa hóa đơn thành công");
			navigate("/bill/list");
		} else {
			alert_user("Xóa hóa đơn thất bại");
		}
	};

	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="fw-bold lead">Hóa đơn</h1>
			{
				role_can_write(role) ? (
					<>
						<button type="button" class="btn align-self-end btn-danger" onClick={_deleteBill}>Xóa</button>
					</>
				) : <></>
			}
			<hr></hr>
			<BillDetail {...bill}></BillDetail>
		</div>
	)
};

export default BillDetailPage;