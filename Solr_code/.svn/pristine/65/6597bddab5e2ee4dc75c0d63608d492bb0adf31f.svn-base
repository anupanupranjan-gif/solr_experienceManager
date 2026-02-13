define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:UserSessionCtrl
   * @description
   * # UserSessionCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.UserSessionCtrl', [])
    .controller('UserSessionCtrl', ['$rootScope','$scope','$location','UserService','ReportService',function ($rootScope,$scope,$location,userService,reportService) {
      var that = this;
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          that.refreshData();
        }
      };
      this.refreshData = function(){
        that.data = {};
        reportService.getActiveSessionUsers(function(data){
          that.data = data;
        });
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();

    }]);
});
