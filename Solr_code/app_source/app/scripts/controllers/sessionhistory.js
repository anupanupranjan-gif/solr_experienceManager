define(['angular','jquery','parsleyjs'], function (angular,$) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:SessionHistoryCtrl
   * @description
   * # SessionHistoryCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.SessionHistoryCtrl', ['ng-bootstrap-datepicker'])
    .controller('SessionHistoryCtrl',['$rootScope','$scope','$location','UserService','ReportService','GraphService','$timeout','$filter',function ($rootScope,$scope,$location,userService,reportService,graphService,$timeout,$filter) {
      var that = this;
      that.chartData = {};
      /*var x = new Date();
      x.setDate(x.getDate()-1);
      var y =new Date();*/
      var x,y;
      x = y = new Date('2/9/2016');
      that.params = {
        'startDate' : $filter('date')(x,'yyyy-MM-dd'),
        'startDateStr' : $filter('date')(x,'MM/dd/yyyy'),
        'endDate' : $filter('date')(y,'yyyy-MM-dd'),
        'endDateStr' : $filter('date')(y,'MM/dd/yyyy'),
        'frequency' : 'HOURLY'
      };
      $scope.graphDataPageViews = [
        {
          'key': 'Single Page Views',
          values :[]
        },
        {
          'key': 'Page Views',
          values :[]
        }
      ];
      $scope.graphDataUsers = [
        {
          'key': 'New Users',
          values :[]
        },
        {
          'key': 'Returning Users',
          values :[]
        },
        {
          'key': 'Total Sessions',
          values :[]
        }
      ];
      $scope.graphOptionsUsers = {
        'title': {
          'text':'Session Users Graph'
        },
        'chart':{
          'xAxis': {
            'axisLabel': that.params.frequency,
            rotateLabels: 0
          }
        }
      };
      $scope.graphOptionsPageViews = {
        'title': {
          'text':'Page Views Graph'
        },
        'chart':{
          'xAxis': {
            'axisLabel': that.params.frequency
          }
        }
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
          that.submitData();
        }
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $timeout(function(){
        that.$sessionHistoryForm = $('#sessionHistoryForm').parsley();
      });
      $rootScope.locationPath = $location.path();
      this.resetData = function(){
        that.params  = {};
      };
      this.submitData = function(){
        var x = that.$sessionHistoryForm.validate();
        if(x) {
          reportService.getSessionByHour(that.params,function(data){
            $scope.graphOptionsPageViews.chart.xAxis.axisLabel = $scope.graphOptionsUsers.chart.xAxis.axisLabel = that.params.frequency;
            $scope.graphDataPageViews= graphService.stackedAreaDataFromTable($scope.graphDataPageViews,data,['noOfSinglePageView','noOfPageView']);
            $scope.graphDataUsers= graphService.stackedAreaDataFromTable($scope.graphDataUsers,data,['noOfNewUser','noOfReturningUser','noOfSession']);
          });
        }
      };
      //that.chartData = {'Values':[[999.99,899.99,799.99,699.99,599.99,699.99,799.99,499.99,599.99,499.99,399.99,399.99,999.99,899.99,799.99,699.99,599.99,699.99,799.99,499.99,599.99,499.99,399.99,399.99,999.99,899.99,799.99,699.99,599.99,699.99,799.99,499.99,599.99,499.99,399.99,399.99]],'labels':['2015-M01','2015-M02','2015-M03','2015-M04','2015-M05','2015-M06','2015-M07','2015-M08','2015-M09','2015-M10','2015-M11','2015-M12','2015-M01','2015-M02','2015-M03','2015-M04','2015-M05','2015-M06','2015-M07','2015-M08','2015-M09','2015-M10','2015-M11','2015-M12','2015-M01','2015-M02','2015-M03','2015-M04','2015-M05','2015-M06','2015-M07','2015-M08','2015-M09','2015-M10','2015-M11','2015-M12']};
    }]);
});
