var usersReportApp= angular.module('usersReportApp',['chart.js'])

usersReportApp.controller('usersReportController',function($scope,$http){
	
	$scope.adminAccountId = {"accountId" : "123456"};
	$http({
			headers: {
				'Accept': 'application/json',
				'Content-Type': 'application/json'
			},
			method: 'POST',
			url: 'http://52.25.168.158:8080/reporting/service/v1/reporting/activeSession',
			data:$scope.adminAccountId,
			dataType: 'application/json',
				}).then(function successCallback(response) {
					alert("success");
				    $scope.responseData=response;
					fireDoughnutGraph();
				},
				function errorCallback(response) {
				
				});
	
	
	
	var allValues = {"Values":[[65,59,80,81,56,55,40],[28,48,40,28,86,25,90]], 
				   "labels":["January","February","March","April","May","June","July"],
				   "series":["Series A","series B"]};
				   
	
	var fireDoughnutGraph=function(){
		//Doughnut Graph data
		$scope.doughnutSeries = ["New Users", "Returning Users"];
		$scope.doughnutLabels = ["New Users", "Returning Users"];
		$scope.doughnutdata = [$scope.responseData.data.totalNewUsers, $scope.responseData.data.totalReturningUsers];
		
	}
	
	
	
});