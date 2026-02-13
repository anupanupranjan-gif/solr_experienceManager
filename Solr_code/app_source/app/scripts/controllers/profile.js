define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:ProfileCtrl
   * @description
   * # ProfileCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.ProfileCtrl', [])
    .controller('ProfileCtrl', ['$rootScope','$scope','$timeout','$location','UserService','AlertService',function ($rootScope,$scope,$timeout,$location,userService,alert) {
      var that = this;
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          that.userProfile = {
            'email': $scope.profile.email,
            'firstName' : $scope.profile.firstName,
            'lastName' : $scope.profile.lastName,
            'contactNumber' : $scope.profile.contactNumber
          };
        }
      };
      this.editSettings = {
        'cancelLink' :'#/dashboard',
        'showRole' : false
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
      this.updateUser = function(){
        userService.updateProfile(that.userProfile,function(data){
          if(!data.error) {
            userService.refreshUser(function(){
              alert.showSuccess('Profile saved sucessfully',function(){
                $timeout(function(){
                  $location.path('/dashboard');
                },1);
              });
            });
          } else {
            alert.showFailure('Something went wrong');
          }
        });
      };
    }]);
});
