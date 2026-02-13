define(['angular','jquery','datepicker'], function (angular,$) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:ProductSummaryCtrl
   * @description
   * # ProductSummaryCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.ProductSummaryCtrl', ['ng-bootstrap-datepicker'])
    .controller('ProductSummaryCtrl', ['$rootScope','$scope','$location','UserService','ReportService','$timeout','$filter',function ($rootScope,$scope,$location,userService,reportService,$timeout,$filter) {
      var that = this;
      var x = new Date();
      x.setFullYear(x.getFullYear()-1);
      var y =new Date();
      that.params = {
        'startDate' : $filter('date')(x,'yyyy-MM-dd'),
        'startDateStr' : $filter('date')(x,'MM/dd/yyyy'),
        'endDate' : $filter('date')(y,'yyyy-MM-dd'),
        'endDateStr' : $filter('date')(y,'MM/dd/yyyy'),
        'frequency' : 'MONTHLY'
      };
      that.options = {
        clearBtn: true,
        autoClose: true,
        todayHighlight: true,
        todayBtn : 'linked',
        /*startDate : $filter('date')(x,'MM/dd/yyyy'),*/
        endDate : $filter('date')(y,'MM/dd/yyyy')
      };
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          that.fetchTableData();
        }
      };
      this.fetchTableData = function(){
        console.log(that.params);
        reportService.getProductSummaryTable(that.params,function(data){
          that.tableData = data;
        });
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $timeout(function(){
        that.$productForm = $('#productForm').parsley();
      });
      $rootScope.locationPath = $location.path();
      this.resetData = function(){
        that.params  = {};
      };

      this.submitData = function(){
        var x = that.$productForm.validate();
        if(x) {
          that.fetchTableData();
          reportService.getProductSummary(that.params,function(data){
            that.chartData.Values = [data.Values];
            that.chartData.labels = data.labels;
          });
        }
      };
      that.chartData = {'Values':[[65, 59, 80, 81, 56, 55, 40],[28, 48, 40, 19, 86, 27, 90],[15,27,35,44,12,95,33]],'labels':['2015-M01','2015-M02','2015-M03','2015-M04','2015-M05','2015-M06','2015-M07'],'series':['Google','Bing','Widget']};
      //that.tableData = {'tableTitle':'product_summary','columns':[{'label':'Account ID','property':'accountId'},{'label':'Frequency','property':'frequency'},{'label':'FValue','property':'fValue'},{'label':'Product ID','property':'productId'},{'label':'Total Quantity','property':'totalQuantity'},{'label':'Total Sale','property':'totalSale'}],'rows':[{'accountId':1,'frequency':'YTD','fvalue':'YTD','productId':'prod01','totalQuantity':1000,'totalSale':999999.99},{'accountId':11,'frequency':'YTD','fvalue':'YTD','productId':'prod02','totalQuantity':2000,'totalSale':9999.99},{'accountId':'2','frequency':'YTD','fvalue':'YTD','productId':'prod03','totalQuantity':200,'totalSale':999.99},{'accountId':'22','frequency':'YTD','fvalue':'YTD','productId':'prod04','totalQuantity':2100,'totalSale':11999.99}]};
    }]);
});
