import { useState, useEffect } from 'react';
import { getMeds } from './urls';
import { get_money_text, role_can_write } from './utils';
import { Link } from 'react-router';
import { useContext } from 'react';
import { UserContext } from './contexts';

export const MedsListSearchBox = ({addCallback}) => {
	const [searchText, setSearchText] = useState('');

	const [searchedMeds, setSearchedMeds] = useState([]);

	const _getMeds = async () => {
		const res = await getMeds();
		setSearchedMeds(res.data.data);
	};

	const [amounts, setAmounts] = useState({});

	return (
		<div class="w-100">
			<div class="input-group">
				<input type="text" class="form-control" id="user-search-box" placeholder="Nhập tên thuốc"
					value={searchText}
					onChange={({ target }) => setSearchText(target.value)}
				/>
				<div class="input-group-append">
					<button type="submit" class="btn btn-primary z-0" onClick={_getMeds}>
						<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-search"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6 -6" /></svg>
					</button>
				</div>
			</div>

			<div class="mt-3">
				{
					searchedMeds.map((val) => {
						return (
							<div key={val.id} class="row w-100 m-0 input-group justify-content-center align-items-center mb-3 border rounded" >
								<div class="ps-3 col-6">
									{val.name} - {val.price}đ - {val.unit}
								</div>

								<div class="col-3 d-flex flex-row">
									<input type="number" min="1" class="form-control" placeholder='So luong' 
									onChange={
										({target}) => {
											const obj = {
												...amounts,
											};
											obj[val.id] = target.value;
											setAmounts(obj);
										}
									}
									/>
								</div>
								<div class="input-group-append w-25 h-100 col-3 pe-0">
									<button onClick={(e) => {
										e.preventDefault();
										if (!amounts[val.id]) return;
										addCallback(val, amounts[val.id]);
									}} type="button" class="btn w-100 h-100 btn-primary">Thêm</button>
								</div>
							</div>
						);
					})
				}
			</div>
		</div>
	);
};

export const MedsList = ({ meds = [], editable=false, setMeds, showAmounts = false }) => {
	const _onDelete = (id) => {
		setMeds(
			meds.filter((val) => {
				return val.id !== id;
			})
		);
	};

	return (
		<div class="w-100">
			<table class="table w-100 table-hover table-striped">
				<thead>
					<tr>
						<th scope="col">#</th>
						<th scope="col">Tên</th>
						<th scope="col">Đơn vị</th>
						<th scope="col">Giá</th>
						{
							showAmounts ? (
								<th scope="col">Số lượng</th>
							) : <></>
						}
						{
							editable ? <th scope="col"></th> : <></>
						}
					</tr>
				</thead>
				<tbody>
					{
						meds.map((val, i) => {
							return (
								<tr key={val.id}>
									<th scope="row">
										<Link to={"/meds/" + val.id}>{i+1}</Link>
									</th>
									<td>{val.name}</td>
									<td>{val.unit}</td>
									<td>{get_money_text(val.price)}</td>
									{
										val.amount > 0 ? (
										<td>{val.amount}</td>
										) : <></>
									}
									{
										editable ? (
											<td>
												<button type="button" class="btn btn-danger" onClick={() => _onDelete(val.id)}>Xóa</button>
											</td>
										) : <></>
									}
								</tr>
							);
						})
					}
				</tbody>
			</table>
		</div>
	)
};

const MedsPage = () => {
	const [meds, setMeds] = useState([]);

	const {role} = useContext(UserContext);

	useEffect(() => {
		const _getMeds = async () => {
			const res = await getMeds();
			setMeds(res.data.data);
		}
		_getMeds();
	}, []);

	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="fw-bold lead">Thuốc</h1>
			<hr></hr>
			<MedsList meds={meds} setMeds={setMeds}></MedsList>
		</div>
	);
};

export default MedsPage;
