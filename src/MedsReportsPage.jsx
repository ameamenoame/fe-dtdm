import { useState, useEffect } from "react";
import { is_response_ok } from "./utils";
import { getMedsReports } from "./urls";
import { alert_user } from "./utils";

const MedsUsageTable = ({from, to}) => {
	const [meds, setMeds] = useState([]);
	useEffect(() => {
		const _foo = async () => {
			if (from === '' || to === '') return;
			const res = await getMedsReports(from, to);
			if (is_response_ok(res)) {
				setMeds(res.data.data);
			} else {
				alert_user("Không lấy được báo cáo doanh thu");
			}
		};
		_foo();
	}, [from, to]);

	return (
		<div class="table-responsive">
			<div>
				{
					meds.length !== 0 ? (
						<>
							{/* <p>Tổng bệnh nhân: {totalPatientCount}</p>
							<p>Tổng doanh thu: {get_money_text(totalRevenue)}</p>
							<p>Tần suất khám: {`${(totalQuota * 100).toFixed(2)}%`}</p> */}
						</>
					) : <></>
				}
			</div>
			<table class="table table-sm table-striped table-hover">
				<thead>
					<tr>
						<th scope="col">#</th>
						<th scope="col">Thuốc</th>
						<th scope="col">Đơn vị tính</th>
						<th scope="col">Số lượng</th>
						<th scope="col">Số lần dùng</th>
					</tr>
				</thead>
				<tbody>
					{
						meds.map((val, i) => {
							return (
								<tr key={i}>
									<th scope="row">{i + 1}</th>
									<td>{val.name}</td>
									<td>{val.unit}</td>
									<td>{val.amount}</td>
									<td>{val.usage_count}</td>
								</tr>
							);
						})
					}
				</tbody>
			</table>
		</div>


	)
};

const MedsReport = () => {
	const [fromDate, setFromDate] = useState('');
	const [toDate, setToDate] = useState('');

	return (
		<div>
			<div class="row">
				<div class="col-6">
					<label for="from-date-input" class="form-label">Từ</label>
					<input required type="date" value={fromDate}
						tooltip=""
						onChange={({ target }) => {
							setFromDate(target.value);
						}}
						class="form-control" id="from-date-input" />

				</div>
				<div class="col-6">
					<label for="to-date-input" class="form-label">Đến</label>
					<input required type="date" value={toDate}
						tooltip=""
						min={fromDate}
						onChange={({ target }) => {
							setToDate(target.value);
						}}
						class="form-control" id="to-date-input" />
				</div>
			</div>
			<hr></hr>
			<MedsUsageTable from={fromDate} to={toDate}></MedsUsageTable>
		</div>
	);

};

const MedsReportPage = () => {
	return (

		<div class="page-panel mt-3 p-5">
			<h1 class="lead fw-bold">Báo cáo sử dụng thuốc</h1>
			<hr></hr>
			<MedsReport></MedsReport>
		</div>

	)
};

export default MedsReportPage;