define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:ReportsCtrl
   * @description
   * # ReportsCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.ReportsCtrl', ['ng-bootstrap-datepicker'])
    .controller('ReportsCtrl', ['$rootScope','$scope','$location','$filter','UserService','ReportService','GraphService',function ($rootScope,$scope,$location,$filter,userService,reportService,graphService) {
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          if($location.search().table) {
            that.params = $location.search();
            that.fetchTableData();
          } else {
            that.resetData();
          }
        }
      };
      var that = this;
      that.params = {};
      that.options = {
        clearBtn: true,
        autoClose: true,
        todayHighlight: true,
        todayBtn : 'linked',
        /*startDate : $filter('date')(x,'MM/dd/yyyy'),*/
        endDate : $filter('date')(new Date(),'MM/dd/yyyy')
      };
      this.resetData = function(){
        var x = new Date();
        x.setFullYear(x.getFullYear()-1);
        var y =new Date();
        that.params = {
          'table': '',
          'startDate' : $filter('date')(x,'yyyy-MM-dd'),
          'startDateStr' : $filter('date')(x,'MM/dd/yyyy'),
          'endDate' : $filter('date')(y,'yyyy-MM-dd'),
          'endDateStr' : $filter('date')(y,'MM/dd/yyyy'),
          'frequency' : 'MONTHLY'
        };
      };
      this.barGraphOptions = {
        chart :{
          margin: {
            top: 20,
            right: 100,
            bottom: 100,
            left: 100
          },
          xAxis : {
            rotateLabels : -30,
            staggerLabels: true,
            axisLabelDistance: 15
          },
          yAxis : {
            axisLabelDistance: 5
          }
        }
      };
      this.reportsData = [
        {
          'values' : [ ]
        }
      ];
      this.tableName = '';
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      this.switchTable = function(tableName){
        if(tableName!== ''){
          that.resetData();
          that.params.table = tableName;
          that.fetchTableData();
        }
      };
      this.fetchTableData = function(){
        if(that.params.table){
          $location.search(that.params);
          reportService.getTableReport(that.params,function(data){
            that.tableData = data;
            that.barGraphOptions.chart.xAxis.axisLabel = (data.columnMaps[0].columnName + ' →') ;
            that.barGraphOptions.chart.yAxis.axisLabel = (data.columnMaps[1].columnName + ' →');
            that.reportsData[0].values = graphService.barDataFromTable(data.rows,data.columnMaps[0].propertyName,data.columnMaps[1].propertyName);
          });
        }
      };
      $rootScope.locationPath = $location.path();
    }]);
});
