define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:EditUserCtrl
   * @description
   * # EditUserCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.EditUserCtrl', [])
    .controller('EditUserCtrl', ['$rootScope','$scope','$routeParams','$location','UserService',function ($rootScope,$scope,$routeParams,$location,userService) {
      $scope.fetch = true;
      var that = this;
      this.editSettings = {
        'cancelLink' :'#/users',
        'showRole' : true
      };
      that.userProfile = null;
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          if($scope.profile.userRole.roleName === 'SYSTEM_ADMIN' || $scope.profile.userRole.roleName === 'ADMIN') {
            if(!$routeParams.id){
              window.alert('Missing Id');
              $location.path('/users');
            } else {
              that.profileId = parseInt($routeParams.id);
            }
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
      $rootScope.locationPath = $location.path();
      this.fetchUsers = function(){
        $scope.fetch = true;
        userService.getUsersByAccount(function(data){
          $scope.fetch = false;
          for (var i = 0; i < data.users.length; i++) {
            var obj = data.users[i];
            if(obj.userId === that.profileId){
              that.userProfile = {
                'email': obj.email,
                'firstName' : obj.firstName,
                'lastName' : obj.lastName,
                'contactNumber' : obj.contactNumber,
                'roleId': obj.userRole.roleId
              };
              break;
            }
          }
          console.log(that.userProfile);
          if(that.userProfile === null) {
            window.alert('Missing Id');
            $location.path('/users');
          }
        });
      };
      this.updateUser = function(){
        userService.updateUser(that.userProfile,function(data){
          if(!data.error) {
            window.alert('Profile saved sucessfully');
            $location.path('/users');

          } else {
            window.alert('Something went wrong');
          }
        });
      };
    }]);
});
