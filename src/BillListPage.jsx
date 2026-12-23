import { useEffect, useState } from "react";
import { useContext } from "react";
import { getBills } from "./urls";
import { UserContext } from "./contexts";
import UserLink from "./UserLink";
import { Link } from "react-router";
import { alert_user, get_money_text, is_response_ok } from "./utils";

const BillList = ({bills}) => {
	return (
		<table class="table table-striped table-hover">
			<thead>
				<tr>
					<th scope="col">Mã</th>
					<th scope="col">Người tạo</th>
					<th scope="col">Bệnh nhân</th>
					<th scope="col">Phí khám</th>
					<th scope="col">Phí thuốc</th>
					<th scope="col">Tổng giá</th>
				</tr>
			</thead>
			<tbody>
				{
					bills.map((val, i) => {
						return (
							<tr key={val.id}>
								<th scope="row">
									<Link to={"/bill/" + val.id}>{val.id}</Link>
								</th>
								<td>
									{val.created_by.name}
								</td>
								<td><UserLink name={val.billed_to.name} id={val.billed_to.id}></UserLink></td>
								<td>{get_money_text(val.checkup_fee)}</td>
								<td>{get_money_text(val.prescription_fee)}</td>
								<td>{get_money_text(val.total)}</td>
							</tr>
						);
					})
				}
			</tbody>
		</table>
	);
};

const BillListPage = () => {
	const [bills, setBills] = useState([]);

	const {user} = useContext(UserContext);

	useEffect(() => {
		const foo = async () => {
			if (user.id === null) return;
			const res = await getBills();
			console.log("res")
			console.log(res.data)
			if (is_response_ok(res)) {
				setBills(res.data.data);
			} else {
				alert_user("Không thể lấy danh sách hóa đơn");
			}
		};
		foo();
	}, [user]);

	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="fw-bold lead">Hóa đơn</h1>
			<hr></hr>
			<BillList bills={bills} />
		</div>
	);
};

export default BillListPage;
