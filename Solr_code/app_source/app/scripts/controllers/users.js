define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:UsersCtrl
   * @description
   * # UsersCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.UsersCtrl', [])
    .controller('UsersCtrl', ['$rootScope','$scope','$location','UserService',function ($rootScope,$scope,$location,userService) {
      $scope.fetch = true;
      $scope.users = [];
      var that = this;
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          if($scope.profile.userRole.roleName === 'SYSTEM_ADMIN' || $scope.profile.userRole.roleName === 'ADMIN') {
            that.fetchUsers();
          } else {
            $location.path('/dashboard');
            $location.replace();
          }
        }
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      this.fetchUsers = function(){
        $scope.fetch = true;
        userService.getUsersByAccount(function(data){
          $scope.fetch = false;
          $scope.users = data.users;
        });
      };
      this.deleteUser = function(userId){
        var x = window.confirm('Are you sure you want to delete this user?');
        if(x){
          userService.deleteUser(userId,function(){
            that.fetchUsers();
          });
        }
      };
      $rootScope.locationPath = $location.path();
    }]);
});
