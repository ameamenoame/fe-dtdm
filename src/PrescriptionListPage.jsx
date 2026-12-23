import { useState } from "react";
import { useEffect } from "react";
import { useContext } from "react";
import { getPrescriptions } from "./urls";
import { alert_user, get_money_text, is_response_ok, server_timestamp_to_date } from "./utils";
import UserLink from "./UserLink";
import { UserContext } from "./contexts";
import DateText from "./DateText";
import { Link } from "react-router";

export const PrescriptionList = ({ pres, addCallback }) => {
	return (
		<div class="table-responsive">
			<table class="table table-striped table-hover">
				<thead>
					<tr>
						<th scope="col">#</th>
						<th scope="col">Tạo bởi</th>
						<th scope="col">Bệnh nhân</th>
						<th scope="col">Trieu chung</th>
						<th scope="col">Chan doan</th>
						<th scope="col">Ngay</th>
						<th scope="col">Tong don gia</th>
						<th scope="col"></th>
					</tr>
				</thead>
				<tbody>
					{
						pres.map((val, i) => {
							return (
								<tr key={val.id}>
									<th scope="row">
										<Link to={"/prescription/" + val.id}>{i + 1}</Link>
									</th>
									<td>
										{val.prescribed_by.name}
									</td>
									<td><UserLink name={val.prescribed_to.name} id={val.prescribed_to.id}></UserLink></td>
									<td>{val.symptoms}</td>
									<td>{val.assessment}</td>
									<td><DateText date={server_timestamp_to_date(val.date)}></DateText></td>
									<td>{get_money_text(val.total)}</td>
									{addCallback ? <td><button type="button" class="btn btn-primary" onClick={() => addCallback(val)}>Chọn</button></td> : <></>}
								</tr>
							);
						})
					}
				</tbody>
			</table>
		</div>
	)

}

const PrescriptionListPage = () => {
	const [pres, setPres] = useState([]);

	const { user } = useContext(UserContext);

	useEffect(() => {
		const _getPres = async () => {
			if (!user.id) return;
			const res = await getPrescriptions();
			console.log("res")
			console.log(res.data);
			if (is_response_ok(res)) {
				setPres(res.data.data);
			} else {
				alert_user("Khong the lay danh sach don thuoc");
			}
		}
		_getPres();
	}, [user]);

	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="fw-bold lead">Danh sách đơn thuốc</h1>
			<hr class="w-100"></hr>

			<div>
				<PrescriptionList pres={pres}></PrescriptionList>
			</div>
		</div>
	);
}

export default PrescriptionListPage;