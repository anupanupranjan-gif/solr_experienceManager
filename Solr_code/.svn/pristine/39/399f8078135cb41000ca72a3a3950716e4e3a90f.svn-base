define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:userProfileEdit
   * @description
   * # userProfileEdit
   */
  angular.module('c360App.directives.UserProfileEdit', [])
    .directive('userProfileEdit', ['UserService',function (userService) {
      return {
        templateUrl: 'views/partials/user/edit.html',
        restrict: 'E',
        scope: {
          profile : '=',
          settings : '='
        },
        link : function(scope){
          userService.getRoles(function(data){
            scope.roles = data.roles;
          });
          scope.roleFilter = function(role){
            return !(scope.$root.userRoleName === 'ADMIN' && role.roleName === 'SYSTEM_ADMIN');
          };
        }
      };
    }]);
});
