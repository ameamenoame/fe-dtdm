import { useEffect, useState } from "react";
import { getRevenueReports } from "./urls";
import { get_money_text, is_response_ok, to_pretty_date_value } from "./utils";
import { alert_user } from "./utils";

const RevenueTable = ({from, to}) => {
	const [days, setDays] = useState([]);
	const [totalPatientCount, setPatientCount] = useState(0);
	const [totalRevenue, setTotalRevenue] = useState(0);
	const [totalQuota, setTotalQuota] = useState('');
	
	useEffect(() => {
		const _foo = async () => {
			if (from === '' || to === '') return;
			const res = await getRevenueReports(from, to);
			if (is_response_ok(res)) {
				setDays(res.data.data.days);
				setPatientCount(res.data.data.total_patient_count);
				setTotalRevenue(res.data.data.total_revenue);
				setTotalQuota(res.data.data.total_quota);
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
					days.length !== 0 ? (
						<>
							<p>Tổng bệnh nhân: {totalPatientCount}</p>
							<p>Tổng doanh thu: {get_money_text(totalRevenue)}</p>
							<p>Tần suất khám: {`${(totalQuota * 100).toFixed(2)}%`}</p>
						</>
					) : <></>
				}
			</div>
			<table class="table table-sm table-striped table-hover">
				<thead>
					<tr>
						<th scope="col">#</th>
						<th scope="col">Ngày</th>
						<th scope="col">Số bệnh nhân</th>
						<th scope="col">Doanh thu</th>
						<th scope="col">Tỷ lệ</th>
					</tr>
				</thead>
				<tbody>
					{
						days.map((val, i) => {
							return (
								<tr key={i}>
									<th scope="row">{i + 1}</th>
									<td>{to_pretty_date_value(val.date)}</td>
									<td>{val.patient_count}</td>
									<td>{get_money_text(val.revenue)}</td>
									<td>{`${(val.quota * 100).toFixed(2)}%`}</td>
								</tr>
							);
						})
					}
				</tbody>
			</table>
		</div>

	);
};

const RevenueReports = () => {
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
			<RevenueTable from={fromDate} to={toDate}></RevenueTable>
		</div>
	);
};

const RevenueReportsPage = () => {
	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="lead fw-bold">Báo cáo doanh thu</h1>
			<hr></hr>
			<RevenueReports></RevenueReports>
		</div>
	);
};

export default RevenueReportsPage;