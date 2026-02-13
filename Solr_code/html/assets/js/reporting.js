var reportingApp= angular.module('reportingApp',['chart.js'])

reportingApp.controller('reportingController',function($scope,$http){

  
  var valuesArray =[];
  $scope.lineGraphShow=true;
  $scope.pieGraph=true;
  var productList={};
  var productListArray=[];
  var productIdArray=[];
  var productPriceArray=[];
  // need to pass json TODO
  $http({
  method: 'GET',
  url: '/web/topSeller?week=44&year=2015&month=11'
    }).then(function successCallback(response) {
        // this callback will be called asynchronously
        // when the response is available
      //  alert(response.data);  
        productList=response.data;
        productListArray=productList.products;
        
        console.log(response.data.products)
        console.log(productListArray.length) 
        
        displayElementy();
        return false;
      }, function errorCallback(response) {
        // called asynchronously if an error occurs
        // or server returns response with an error status.
      });
      
  
  /*	$http({
					method: 'POST',
					url: 'http://localhost:8080/web/getTopSellerByQty', 
          data:true,
						}).then(function successCallback(response) {
							alert("true");
              productList=reponse.data;
              
						}, function errorCallback(response) {
							alert("error");
						});                             */
       var displayElementy = function(){
            for(i=0;i<productListArray.length;i++){
            console.log(productListArray[i].productPrice)                               ;
            productPriceArray[i]=                          productListArray[i].productPrice ;
            productIdArray[i]=                          productListArray[i].productId ;
            }       
                   
                   
        }
         
  
 /*     console.log(productList.products[i])   ;
      
  }*/
  var allValues = {"Values":[[65,59,80,81,56,55,40,99,99],[28,48,40,28,86,25,90,90,90]], 
				   "labels":["January","February","March","April","May","June","July","August","September"],
				   "series":["Series A","series B"]};

				   
  //line chart data
  
  $scope.changeGraph=function(){
	  if($scope.lineGraphShow==true){
		 $scope.lineGraphShow=false;
	  }
	  else{
		 $scope.lineGraphShow=true; 
	  }
  }
  
  $scope.changeChart=function(){
	  if($scope.pieGraph==true){
		 $scope.pieGraph=false;
	  }
	  else{
		 $scope.pieGraph=true; 
	  }
  }
  
  $scope.lineChartLabels = productIdArray;
  $scope.lineChartSeries = allValues.series;
  $scope.lineChartData = [productPriceArray];
  $scope.onClick = function (points, evt) {
    console.log(points, evt);
  };
	
  //Bar chart data
  $scope.barChartLabels = productIdArray;
  $scope.barChartSeries = allValues.series;
  $scope.barChartData = [productPriceArray];
  $scope.onClick = function (points, evt) {
    console.log(points, evt);
  };
  
  
  //pie chart data
  $scope.pieChartLabels =productIdArray;
  $scope.pieChartData = productPriceArray;
  
  //Doughnut Graph data
  $scope.doughnutLabels = productIdArray;
  $scope.doughnutdata = productPriceArray;
});