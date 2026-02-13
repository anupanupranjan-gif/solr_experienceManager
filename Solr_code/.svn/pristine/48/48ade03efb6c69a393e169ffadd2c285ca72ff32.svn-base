define(['angular','jquery','d3-funnel','angular-ui-sortable'], function (angular,$,D3Funnel) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:DashboardCtrl
   * @description
   * # DashboardCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.DashboardCtrl', ['ui.sortable'])
    .controller('DashboardCtrl', ['$rootScope','$scope','$location','$filter','$timeout','UserService','ReportService','GraphService','ReportConstants',function ($rootScope,$scope,$location,$filter,$timeout,userService,reportService,graphService,reportConstants) {
      var that = this;
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          that.fetchUserAccount();
          that.fetchStaticData();
        }
      };
      $scope.sortableOptions = {
        connectWith: '.widgets'
      };
      this.resetCreateParams = function(){
        that.allWidgets = [
          {
            'name':'Widget 1'
          },
          {
            'name':'Widget 2'
          },
          {
            'name':'Widget 3'
          },
          {
            'name':'Widget 4'
          },
          {
            'name':'Widget 5'
          },
          {
            'name':'Widget 6'
          },
          {
            'name':'Widget 7'
          },
          {
            'name':'Widget 8'
          },
          {
            'name':'Widget 9'
          },
          {
            'name':'Widget 10'
          },
          {
            'name':'Widget 11'
          },
          {
            'name':'Widget 12'
          }
        ];
        that.createDashboardParams = {
          'name':'',
          'layout':'single',
          'widgets' : []
        };
      };
      this.resetCreateParams();
      this.userDashboards = [];
      this.removeDashboard = function(index){
        var x = window.confirm('Are you sure you want to delete this dashboard?');
        if(x){
          that.userDashboards.splice(index,1);
          that.showDefaultTab(false);
        }
      };
      this.createDashboard = function(){
        var newDashboard = {};
        angular.copy(that.createDashboardParams,newDashboard);
        that.userDashboards.push(newDashboard);
        that.showDefaultTab(true);
      };
      this.showDefaultTab = function(resetFlag){
        $timeout(function(){
          $('#dashbaordTabs li:eq('+that.userDashboards.length+') a').tab('show');
          if(resetFlag) {
            that.resetCreateParams();
          }
        },0);
      };
      $timeout(function(){
        $('#dashbaordTabs').on('click','a',function (e) {
          e.preventDefault();
          $(this).tab('show');
        });
      },0);
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
      this.fetchUserAccount = function(){
        userService.getAccount(function(data){
          $scope.account = data.account;
          for (var i = 0; i < $scope.account.alerts.length; i++) {
            var obj = $scope.account.alerts[i];
            $rootScope.$broadcast('show_alert',obj);
          }
        });
      };
      this.dpPillDonutOptions = {
        chart : {
          height : 100,
          showLegend : false
        }
      };
      this.barGraphOptions = {
        chart :{
          height:200,
          xAxis : {
            axisLabel :null,
            rotateLabels : 0,
            staggerLabels: true
          },
          yAxis : {
            axisLabel :null
          }
        }
      };
      this.revenueGraphOptions = {};
      this.revenueData = this.brandsData = [
        {
          'values' : [ ]
        }
      ];
      this.pageViewsOptions = this.sessionDataOptions = {
        'chart':{
          'height':200,
          'xAxis' :{
            'rotateLabels':0,staggerLabels: true
          }
        }
      };
      this.pageViewsData = [
        {
          'key': 'Single Page Views',
          values :[]
        },
        {
          'key': 'Page Views',
          values :[]
        }
      ];
      this.sessionData = [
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
      this.staticData = {
        'productRevenue':{
          'today':0
        },
        'orderValue':{
          'today':{
            'avgValue':0
          }
        },
        'productConversion':{
          data : [],
          'today':0
        },
        'orderConversion':{
          data : [],
        'today':0
        },
        'users':{
          data : [],
          'today':0
        }
      };
      this.netChange = function(component,yesterday,today){
        yesterday = yesterday || component.yesterday;
        today = today || component.today;
        component.change = parseInt(yesterday !==0 ? ((today - yesterday)/yesterday)*100 : today);
      };
      this.fetchStaticData = function(){
        reportService.getDashBoardData(function(data){
          that.netChange(data.productRevenue);
          that.netChange(data.productConversion);
          that.netChange(data.orderConversion);
          that.netChange(data.orderValue,data.orderValue.yesterday.avgValue,data.orderValue.today.avgValue);
          data.productConversion.data = graphService.donutDataGeneric(data.productConversion,['today'],true);
          data.orderConversion.data = graphService.donutDataGeneric(data.orderConversion,['today'],true);
          angular.merge(that.staticData,data);
        });
        reportService.getActiveSessionUsers(function(data){
          angular.merge(that.staticData.users,data);
          that.staticData.users.data = graphService.donutDataGeneric(data,['totalNewUsers','totalReturningUsers'],false);
        });
        var x = new Date();
        var obj = {
          'startDate':$filter('date')(x,'yyyy-MM-dd'),
          'endDate':$filter('date')(x,'yyyy-MM-dd')
        };
        reportService.getFunnelData(obj,function(data){
          that.funnelData = graphService.funnelDataGeneric(data,reportConstants.funnelOrder);
          $timeout(function(){
            var chart = new D3Funnel('#funnel');
            chart.draw(that.funnelData, {});
          },0);
        });
        x = new Date();
        var y = new Date();
        x.setDate(x.getDate()-7);
        obj = {
          'frequency':'DAILY',
          'startDate':$filter('date')(x,'yyyy-MM-dd'),
          'endDate':$filter('date')(y,'yyyy-MM-dd')
        };
        var brandInputs = {};
        angular.copy(obj,brandInputs);
        brandInputs.table = 'TopSearchBrands';
        reportService.getTableReport(brandInputs,function(data){
          that.brandsData[0].values = graphService.barDataFromTable(data.rows,'brandName','count');
        });
        var revenueInputs = {};
        angular.copy(obj,revenueInputs);
        reportService.getRevenue(revenueInputs,function(data){
          if(!data.error){
            that.revenueData = graphService.graphData(data,'Order Revenue');
          }
        });
        var sessionInputs = {};
        angular.copy(obj,sessionInputs);
        reportService.getSessionByHour(sessionInputs,function(data){
          that.pageViewsData= graphService.stackedAreaDataFromTable(that.pageViewsData,data,['noOfSinglePageView','noOfPageView']);
          that.sessionData= graphService.stackedAreaDataFromTable(that.sessionData,data,['noOfNewUser','noOfReturningUser','noOfSession']);
        });

      };
    }]).filter('abs', function() {
      return function(input) {
        return Math.abs(input);
      };
    }).filter('round', function() {
      return function(input) {
        return Math.round(input);
      };
    }).filter('twoDecimals', function() {
      return function(input) {
        return parseFloat(Math.round(input * 100) / 100).toFixed(2);
      };
    });
});