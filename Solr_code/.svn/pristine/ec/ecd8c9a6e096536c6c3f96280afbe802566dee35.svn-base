define(['angular','jquery','d3','parsleyjs'], function (angular,$,d3) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:OrderRevenueCtrl
   * @description
   * # OrderRevenueCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.OrderRevenueCtrl', ['ng-bootstrap-datepicker'])
    .controller('OrderRevenueCtrl', ['$rootScope','$scope','$location','UserService','ReportService','$timeout','$filter','ReportConstants','GraphService',function ($rootScope,$scope,$location,userService,reportService,$timeout,$filter,reportConstants,graphService) {
      var that = this;
      $scope.reportConstants = reportConstants.filters;
      that.chartData = {};
      var x = new Date();
      x.setMonth(x.getMonth()-1);
      var y =new Date();
      that.params = {
        'startDate' : $filter('date')(x,'yyyy-MM-dd'),
        'startDateStr' : $filter('date')(x,'MM/dd/yyyy'),
        'endDate' : $filter('date')(y,'yyyy-MM-dd'),
        'endDateStr' : $filter('date')(y,'MM/dd/yyyy'),
        'frequency' : 'DAILY'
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
      $scope.graphOptions = {
        'title': {
          'text':'Order Revenue Graph'
        },
        'chart':{
          'xAxis': {
            'axisLabel': that.params.frequency
          },
          'yAxis': {
            'axisLabel': 'Revenue in $',
            'axisLabelDistance': 0,
            tickFormat: function(d){
              return d3.format('.02f')(d);
            }
          }
        }
      };
      $scope.graphData = [{ values: [], key: 'Order Revenue' }];

      that.sunBurstData = [];
      that.sunBurstOptions = {};

      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $timeout(function(){
        that.$revenueForm = $('#revenueForm').parsley();
      });
      $rootScope.locationPath = $location.path();
      this.resetData = function(){
        that.params  = {};
      };
      this.submitData = function(){
        var x = that.$revenueForm.validate();
        if(x) {
          reportService.getRevenue(that.params,function(data){
            if(!data.error){
              $scope.graphOptions.chart.xAxis.axisLabel = that.params.frequency;
              $scope.graphData = graphService.graphData(data,'Order Revenue');
            }
          });
        }
      };
      this.applyFilter = function(filter){
        if(!$scope.originalParams) {
          $scope.originalParams = angular.copy(that.params);
        }
        $scope.appliedFilters = [];
        that.params = angular.copy($scope.originalParams);
        $scope.selectedFilter = filter;
        that.tableOptions.clickableColumn = filter.clickableColumn || '';
        that.params.table = filter.table;
        that.params.filter = filter.filter;
        that.tableData = {
          loading : true
        };
        reportService.getTableReport(that.params,function(data){
          that.tableData = data;
          that.sunBurstData[0] = {
            'name':'Total Revenue',
            'children' :graphService.sunBurstFromTable(data.rows,that.tableOptions.clickableColumn,'totalSale')
          };
          console.log(JSON.stringify(that.sunBurstData));
        });
      };
      this.tableOptions = {
        'clickHandler' : function(rowObj,propertyName){
          var text = rowObj[propertyName];
          var subFilter = $scope.selectedFilter.subFilter;
          if(subFilter) {
            if(subFilter.table !== 'ProductDetail') {
              $scope.appliedFilters.push({'label':subFilter.label,'value':text});
              that.params[subFilter.filter] = text;
              that.params.table = subFilter.table || that.params.table;
              that.tableData.loading= true;
              that.tableOptions.clickableColumn = subFilter.clickableColumn || '';
              reportService.getTableReport(that.params,function(data){
                that.tableData = data;
                $scope.selectedFilter = $scope.selectedFilter.subFilter || null;
              });
            } else {
              $scope.appliedFilters.push({'label':subFilter.label,'value':rowObj.productName});
              that.params.table = subFilter.table || that.params.table;
              that.params.productId = rowObj.productId;
              that.params.productName = rowObj.productName;
              that.params.filter = 'product';
              that.productData = {
                'loading': true
              };
              that.tableOptions.clickableColumn = subFilter.clickableColumn || '';
              reportService.getJSONReport(that.params,function(data){
                that.tableData = null;
                that.productData = data;
                $scope.selectedFilter = $scope.selectedFilter.subFilter || null;
              });
            }
          }
        }
      };
      //that.chartData = {'Values':[[999.99,899.99,799.99,699.99,599.99,699.99,799.99,499.99,599.99,499.99,399.99,399.99,999.99,899.99,799.99,699.99,599.99,699.99,799.99,499.99,599.99,499.99,399.99,399.99,999.99,899.99,799.99,699.99,599.99,699.99,799.99,499.99,599.99,499.99,399.99,399.99]],'labels':['2015-M01','2015-M02','2015-M03','2015-M04','2015-M05','2015-M06','2015-M07','2015-M08','2015-M09','2015-M10','2015-M11','2015-M12','2015-M01','2015-M02','2015-M03','2015-M04','2015-M05','2015-M06','2015-M07','2015-M08','2015-M09','2015-M10','2015-M11','2015-M12','2015-M01','2015-M02','2015-M03','2015-M04','2015-M05','2015-M06','2015-M07','2015-M08','2015-M09','2015-M10','2015-M11','2015-M12']};
    }]);
});
