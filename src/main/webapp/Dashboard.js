let dash_table_display = false;
let page = ``;

function ShowDashboard(){
    document.getElementById("content-div").style.display="flex";
    document.getElementById("Purtable-content-div").style.display="none";
    document.getElementById("Saletable-content-div").style.display="none";
}
function ShowPurchase(){
    document.getElementById("Purtable-content-div").style.display="flex";
    document.getElementById("content-div").style.display="none";
    document.getElementById("Saletable-content-div").style.display="none";
}
function ShowSale(){
    document.getElementById("Saletable-content-div").style.display="flex";   
    document.getElementById("content-div").style.display="none";
    document.getElementById("Purtable-content-div").style.display="none";
}
function SelectDashboard(){
	document.getElementById("dashboardOpt").style.color="#6a93ff";
	document.getElementById("dashboardOpt").style.borderBottom="3.5px solid #6a93ff";
	document.getElementById("purchaseOpt").style.color="white";
	document.getElementById("purchaseOpt").style.border="none";
	document.getElementById("salesOpt").style.color="white";
	document.getElementById("salesOpt").style.border="none";
}
function SelectPurchase(){
	document.getElementById("purchaseOpt").style.color="#6a93ff";
	document.getElementById("purchaseOpt").style.borderBottom="3.5px solid #6a93ff";
	document.getElementById("dashboardOpt").style.color="white";
	document.getElementById("dashboardOpt").style.border="none";
	document.getElementById("salesOpt").style.color="white";
	document.getElementById("salesOpt").style.border="none";
}
function SelectSales(){
	document.getElementById("salesOpt").style.color="#6a93ff";
	document.getElementById("salesOpt").style.borderBottom="3.5px solid #6a93ff";
	document.getElementById("purchaseOpt").style.color="white";
	document.getElementById("purchaseOpt").style.border="none";
	document.getElementById("dashboardOpt").style.color="white";
	document.getElementById("dashboardOpt").style.border="none";
}
function SelectDisplay(){
	document.getElementById("displayButton").style.color = '#6a93ff';
	document.getElementById("displayButton").style.border = '2px solid #6a93ff';
	document.getElementById("entryButton").style.color = 'white';
	document.getElementById("entryButton").style.border = 'none';
}
function SelectEntry(){
	document.getElementById("entryButton").style.color = '#6a93ff';
	document.getElementById("entryButton").style.border = '2px solid #6a93ff';
	document.getElementById("displayButton").style.color = 'white';
	document.getElementById("displayButton").style.border = 'none';
}
function ShowDashChart(){	
	var xhr = new XMLHttpRequest();
	xhr.open('POST', 'DashboardChart', true);
	xhr.setRequestHeader('Content-Type', 'application/json');
	xhr.onreadystatechange = function () {
	    if (xhr.readyState === XMLHttpRequest.DONE) {
	        if (xhr.status === 200) {
	            
	            let chartData = {
			   		labels: ["Purchase-Amount", "Sales-Amount"],
			   		data: [0,0],
				};
				function updateChart(labels, data) {
				    myChart.data.labels = labels;
				    myChart.data.datasets[0].data = data;
				    myChart.update();
				}
				const myChart = new Chart(document.getElementById("myChart"), {
			    type: "doughnut",
			    data: {
			        labels: chartData.labels,
			        datasets: [{
			            label: "Amount",
			            data: chartData.data,
			            backgroundColor: ["#9933ff", "#8000ff"]
			        }],
			    },
			    options: {
			        borderColor: "#6a93ff",
			        borderWidth: 2,
			        borderRadius: 2,
			        hoverBorderWidth: 0,
			        plugins: {
			            legend: {
			                display: false,
			            },
			        },
			    },
				});
				
	            var responseData = JSON.parse(xhr.responseText);
				chartData.labels[0]='Purchase-Amount';
				chartData.labels[1]='Sales-Amount';
				chartData.data[0] = responseData.purchaseAmount;
	            chartData.data[1] = responseData.salesAmount;
	 			document.getElementById("purchaseAmount").innerHTML=chartData.data[0];
				document.getElementById("salesAmount").innerHTML=chartData.data[1];
	          	updateChart(chartData.labels,chartData.data);
	        } else {
	            console.error('Failed to fetch data from servlet:', xhr.status);
	        }
	    }
	};
	xhr.send();;
};
function ShowDashGraph(){
	var xhr = new XMLHttpRequest();
	xhr.open('POST', 'DashboardGraph', true);
	xhr.setRequestHeader('Content-Type', 'application/json');
	xhr.onreadystatechange = function () {
	    if (xhr.readyState === XMLHttpRequest.DONE) {
	        if (xhr.status === 200) {			
				let chartData = {
				    labels: [],
				    data: []
				};
				function updateChart(labels, data) {
					    myChart.data.labels = labels;
					    myChart.data.datasets[0].data = data;
	
					    myChart.update();
					}
				const myChart = new Chart(document.getElementById("lineChart"),{
				    type: "line",
				    data: {
				        labels: chartData.labels,
				        datasets: [{
				            label: "Amount",
				            data: chartData.data,
				            lineTension: 0.5,
				        }],
				    },
				    options: {
				        scales: {
				            x: {
				                grid: {
				                    display: true
				                },
				                ticks: {
				                    color: 'white'
				                },
				            },
				            y: {
				                grid: {
				                    display: true
				                },
				                ticks: {
				                    color: 'white'
				                }
				            },
				        },
				        plugins: {
				            legend: {
				                display: false,
				            },
				        },
				    },
				});
				var responseData = JSON.parse(xhr.responseText);
				var myList = [];
				myList = responseData;
				monthList = myList[0];
				amountList = myList[1];
				
				for(var i =0;i<monthList.length;i++){
					if(monthList[i] === '1'){
						monthList[i] = 'January';
					}else if(monthList[i] === '2'){
						monthList[i] = 'February';
					}else if(monthList[i] === '3'){
						monthList[i] = 'March';
					}else if(monthList[i] === '4'){
						monthList[i] = 'April';
					}else if(monthList[i] === '5'){
						monthList[i] = 'May';
					}else if(monthList[i] === '6'){
						monthList[i] = 'June';
					}else if(monthList[i] === '7'){
						monthList[i] = 'July';
					}else if(monthList[i] === '8'){
						monthList[i] = 'August';
					}else if(monthList[i] === '9'){
						monthList[i] = 'September';
					}else if(monthList[i] === '10'){
						monthList[i] = 'October';
					}else if(monthList[i] === '11'){
						monthList[i] = 'November';
					}else{
						monthList[i] = 'December';
					}
				}
				chartData.labels = monthList;
	            chartData.data = amountList;
				console.log(chartData.data);
	          	updateChart(chartData.labels,chartData.data);
	          } else {
	            console.error('Failed to fetch data from servlet:', xhr.status);
	        }
	    }
	};
	xhr.send();;
}
function ShowDashTable(){
	var xhr = new XMLHttpRequest();
	xhr.open('POST', 'DashboardTable');
	xhr.setRequestHeader('Content-Type', 'application/json');
	xhr.onload = function() {
	    if (xhr.status >= 200 && xhr.status < 300) {
	        var data = JSON.parse(xhr.responseText);
	        var table = document.getElementById('dashboard-table');
	        while (table.rows.length > 1) {
	            table.deleteRow(1);
	        }
	        data.forEach(function(rowData) {
	            var row = table.insertRow();
	            rowData.forEach(function(cellData) {
	                var cell = row.insertCell();
	                cell.textContent = cellData;
	            });
	        });
	    } else {
	        console.error('Request failed with status:', xhr.status);
	    }
	};	
	xhr.onerror = function() {
	    console.error('Request failed');
	};
	xhr.send();
}
function ShowDashSales(){
	let myList = [];
	let monthList = [];
	let amountList = []; 
	var xhr = new XMLHttpRequest();
	xhr.open('POST', 'DashboardSales', true);
	xhr.setRequestHeader('Content-Type', 'application/json');
	xhr.onreadystatechange = function () {
	    if (xhr.readyState === XMLHttpRequest.DONE) {
	        if (xhr.status === 200) {
				var responseData = JSON.parse(xhr.responseText);
				myList = responseData;
				monthList = myList[0];
				amountList = myList[1];
				
				for(var i =0;i<monthList.length;i++){
					if(monthList[i] === '1'){
						monthList[i] = 'January';
					}else if(monthList[i] === '2'){
						monthList[i] = 'February';
					}else if(monthList[i] === '3'){
						monthList[i] = 'March';
					}else if(monthList[i] === '4'){
						monthList[i] = 'April';
					}else if(monthList[i] === '5'){
						monthList[i] = 'May';
					}else if(monthList[i] === '6'){
						monthList[i] = 'June';
					}else if(monthList[i] === '7'){
						monthList[i] = 'July';
					}else if(monthList[i] === '8'){
						monthList[i] = 'August';
					}else if(monthList[i] === '9'){
						monthList[i] = 'September';
					}else if(monthList[i] === '10'){
						monthList[i] = 'October';
					}else if(monthList[i] === '11'){
						monthList[i] = 'November';
					}else{
						monthList[i] = 'December';
					}
				}
				console.log(monthList);
				document.getElementById("boxMonth1").innerHTML = monthList[0];
				document.getElementById("boxMonth2").innerHTML = monthList[1];
				document.getElementById("boxMonth3").innerHTML = monthList[2];
				document.getElementById("boxAmount1").innerHTML = amountList[0];
				document.getElementById("boxAmount2").innerHTML = amountList[1];
				document.getElementById("boxAmount3").innerHTML = amountList[2];
			}else {
	            console.error('Failed to fetch data from servlet:', xhr.status);
	        }
	    }
	};
	xhr.send();;
}	
function ShowPurTable(){
	page = `purchase`;
	document.getElementById("purTableInsert").style.display="none";
	document.getElementById("purtable-div").style.display="flex";

	var xhr = new XMLHttpRequest();
	xhr.open('POST', 'PurDisplayDB');
	xhr.setRequestHeader('Content-Type', 'application/json');
	xhr.onload = function() {
	    if (xhr.status >= 200 && xhr.status < 300) {
	        var data = JSON.parse(xhr.responseText);
	        var table = document.getElementById('purchase-table');
	        while (table.rows.length > 1) {
	            table.deleteRow(1);
	        }
	        data.forEach(function(rowData) {
	            var row = table.insertRow();            
	            var checkboxCell = row.insertCell();
                var checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
				checkbox.className = 'rowCheckBox';
                checkboxCell.appendChild(checkbox);
	            rowData.forEach(function(cellData) {
	                var cell = row.insertCell();
	                cell.textContent = cellData;
	            });
	        });
	    } else {
	        console.error('Request failed with status:', xhr.status);
	    }
	};
	xhr.onerror = function() {
	    console.error('Request failed');
	};
	xhr.send();
}
function ShowPurInsert(){
	document.getElementById("purtable-div").style.display="none";
	document.getElementById("purTableInsert").style.display="grid";
};
function SavePurInsert(){	
	var material_id = document.getElementById('purMid').value;
	var material_name = document.getElementById('purMName').value;
	var bill_number = document.getElementById('purBillNum').value;
	var bill_date = document.getElementById('purBillDate').value;
	var supplier_name = document.getElementById('purSupName').value;
	var GST_num = document.getElementById('purGSTNum').value;
	var quantity = document.getElementById('purQty').value;
	var rate_per_unit = document.getElementById('purRPU').value;
	var taxable_amount = document.getElementById('purTaxAmt').value;
	var cgst_percent = document.getElementById('purCGSTper').value;
	var cgst_amount = document.getElementById('purCGSTamt').value;
	var sgst_percent = document.getElementById('purSGSTper').value;
	var sgst_amount = document.getElementById('purSGSTamt').value;
	var total_gst = document.getElementById('purTotalGST').value;
	var invoice_amount = document.getElementById('purInvoiceAmt').value; 

	const xhr = new XMLHttpRequest();
	xhr.open("POST", `PurInsertDB?m_id=${material_id}&m_name=${material_name}&bill_num=${bill_number}&bill_date=${bill_date}&sup_name=${supplier_name}&gst_num=${GST_num}&quantity=${quantity}&r_p_u=${rate_per_unit}&tax_amt=${taxable_amount}&cgst_per=${cgst_percent}&cgst_amt=${cgst_amount}&sgst_per=${sgst_percent}&sgst_amt=${sgst_amount}&tot_gst=${total_gst}&invoice_amt=${invoice_amount}`);
	xhr.onload = () => {
		if (xhr.status === 200 && xhr.readyState === 4) {
			console.log("success");
			alert("Data Entered!!!");
		} else {
			alert("Data cannot be entered!!!");
		}		
	}
	xhr.send();	
}
function ShowSaleTable(){
	page = `sales`;
	document.getElementById("saleTableInsert").style.display="none";
	document.getElementById("saletable-div").style.display="flex";

	var xhr = new XMLHttpRequest();
	xhr.open('POST', 'SaleDisplayDB');
	xhr.setRequestHeader('Content-Type', 'application/json');	
	xhr.onload = function() {
	    if (xhr.status >= 200 && xhr.status < 300) {
	        var data = JSON.parse(xhr.responseText);
	        var table = document.getElementById('sale-table');
	        while (table.rows.length > 1) {
	            table.deleteRow(1);
	        }
	        console.log(data)
	        data.forEach(function(rowData) {
	            var row = table.insertRow();
	            var checkboxCell = row.insertCell();
                var checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
				checkbox.className = 'rowCheckBox';
                checkboxCell.appendChild(checkbox);
	            rowData.forEach(function(cellData) {
	                var cell = row.insertCell();
	                cell.textContent = cellData;
	            });
	        });
	    } else {
	        console.error('Request failed with status:', xhr.status);
	    }
	};
	xhr.onerror = function() {
	    console.error('Request failed');
	};
	xhr.send();
}
function ShowSaleInsert(){
	document.getElementById("saletable-div").style.display="none";
	document.getElementById("saleTableInsert").style.display="grid";
}
function SaveSaleInsert(){
	var material_id = document.getElementById('saleMid').value;
	var material_name = document.getElementById('saleMName').value;
	var invoice_number = document.getElementById('saleInvoiceNum').value;
	var invoice_date = document.getElementById('saleInvoiceDate').value;
	var buyer_name = document.getElementById('saleBuyerName').value;
	var GST_num = document.getElementById('saleGSTNum').value;
	var cgst_percent = document.getElementById('saleCGSTper').value;
	var cgst_amount = document.getElementById('saleCGSTamt').value;
	var sgst_percent = document.getElementById('saleSGSTper').value;
	var sgst_amount = document.getElementById('saleSGSTamt').value;
	var total_gst = document.getElementById('saleTotalGST').value;
	var invoice_amount = document.getElementById('saleInvoiceAmt').value; 

	const xhr = new XMLHttpRequest();
	xhr.open("POST",`SaleInsertDB?m_id=${material_id}&m_name=${material_name}&invoice_num=${invoice_number}&invoice_date=${invoice_date}&buyer_name=${buyer_name}&buyer_gst_num=${GST_num}&cgst_per=${cgst_percent}&cgst_amt=${cgst_amount}&sgst_per=${sgst_percent}&sgst_amt=${sgst_amount}&tot_gst=${total_gst}&invoice_amt=${invoice_amount}`);
	xhr.onload = () => {
		console.log(xhr.responseText);
		if (xhr.status === 200 && xhr.readyState === 4) {
			console.log("success");
			alert("Data Entered!!!");
		} else {
			alert("Data cannot be entered!!!");
		}		
	}
	xhr.send();
}
function SearchData(){
	console.log(page);
	var search = document.getElementById("searchBar").value;
	const xhr = new XMLHttpRequest();
	if(page === `purchase`){
		xhr.open("POST", `PurSearchDB?search=${search}`);
		xhr.setRequestHeader('Content-Type', 'application/json');
		xhr.onload = function() {
			if (xhr.status >= 200 && xhr.status < 300) {
				var data = JSON.parse(xhr.responseText);
				console.log(data);
				var table = document.getElementById('purchase-table');
				while (table.rows.length > 1) {
					table.deleteRow(1);
				}
				data.forEach(function(rowData) {
					var row = table.insertRow();            
					var checkboxCell = row.insertCell();
					var checkbox = document.createElement('input');
					checkbox.type = 'checkbox';
					checkboxCell.appendChild(checkbox);
					rowData.forEach(function(cellData) {
						var cell = row.insertCell();
						cell.textContent = cellData;
					});
				});
			} else {
				console.error('Request failed with status:', xhr.status);
			}
		};
		xhr.onerror = function() {
			console.error('Request failed');
		};
		xhr.send();
	}
	else if(page === `sales`){
		xhr.open("POST", `SaleSearchDB?search=${search}`);
		xhr.setRequestHeader('Content-Type', 'application/json');
		xhr.onload = function() {
			if (xhr.status >= 200 && xhr.status < 300) {
				var data = JSON.parse(xhr.responseText);
				var table = document.getElementById('sale-table');
				while (table.rows.length > 1) {
					table.deleteRow(1);
				}
				data.forEach(function(rowData) {
					var row = table.insertRow();            
					var checkboxCell = row.insertCell();
					var checkbox = document.createElement('input');
					checkbox.type = 'checkbox';
					checkboxCell.appendChild(checkbox);
					rowData.forEach(function(cellData) {
						var cell = row.insertCell();
						cell.textContent = cellData;
					});
				});
			} else {
				console.error('Request failed with status:', xhr.status);
			}
		};
		xhr.onerror = function() {
			console.error('Request failed');
		};
		xhr.send();
	}
	else{
		alert("Select Table Before Search!!!");
	}
}
function DeletePurData(){
	var checkboxes = document.querySelectorAll('.rowCheckBox');
	var selectedRowValues = [];

	checkboxes.forEach(function(checkbox) {
		if (checkbox.checked) {
		var row = checkbox.closest('tr');
		var cells = row.querySelectorAll('td:nth-child(-n+3)');
		var rowData = [];

		cells.forEach(function(cell) {
			rowData.push(cell.textContent.trim());
		});

		selectedRowValues.push(rowData);
		}
	});

	var material_id = selectedRowValues[0][1];
	console.log (material_id);

	var xhr = new XMLHttpRequest();
	xhr.open('POST', `PurDeleteDB?material_id=${material_id}`);
	xhr.setRequestHeader('Content-Type', 'application/json');
	xhr.onload = function () {
		if (xhr.status >= 200 && xhr.status < 300) {
			alert(`Value with Material ID ${material_id} Deleted!!!`)
	        
	    } else {
	        console.error('Request failed with status:', xhr.status);
	    }
	};
	xhr.onerror = function() {
	    console.error('Request failed');
	};
	xhr.send();
	console.log('Values of the first three cells of selected rows:', selectedRowValues);
}
function DeleteSaleData(){
	var checkboxes = document.querySelectorAll('.rowCheckBox');
	var selectedRowValues = [];

	checkboxes.forEach(function(checkbox) {
		if (checkbox.checked) {
		var row = checkbox.closest('tr');
		var cells = row.querySelectorAll('td:nth-child(-n+3)');
		var rowData = [];

		cells.forEach(function(cell) {
			rowData.push(cell.textContent.trim());
		});

		selectedRowValues.push(rowData);
		}
	});
	var material_id = selectedRowValues[0][1];
	console.log (material_id);
	var xhr = new XMLHttpRequest();
	xhr.open('POST', `SaleDeleteDB?material_id=${material_id}`);
	xhr.setRequestHeader('Content-Type', 'application/json');
	xhr.onload = function () {
		if (xhr.status >= 200 && xhr.status < 300) {
			alert(`Value with Material ID ${material_id} Deleted!!!`)
	        
	    } else {
	        console.error('Request failed with status:', xhr.status);
	    }
	};
	xhr.onerror = function() {
	    console.error('Request failed');
	};
	xhr.send();
	console.log('Values of the first three cells of selected rows:', selectedRowValues);
}