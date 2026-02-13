define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:SearchTermsCtrl
   * @description
   * # SearchTermsCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.SearchTermsCtrl', [])
    .controller('SearchTermsCtrl', ['$rootScope','$scope','$location','UserService','ReportService','GraphService',function ($rootScope,$scope,$location,userService,reportService,graphService) {
      var that = this;
      $scope.graphOptions = {};
      $scope.graphData = [];
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          reportService.getSearchTermsTable(function(data){
            that.tableData = data;
            $scope.graphData = graphService.pieDataFromTable(data.rows,'userQuery','count');
          });
        }
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
    }]);
});
