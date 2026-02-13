define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:userProfile
   * @description
   * # userProfile
   */
  angular.module('c360App.directives.UserProfile', [])
    .directive('userProfile', ['UserService',function (userService) {
      return {
        templateUrl: 'views/partials/user/create.html',
        restrict: 'E',
        scope: {
          profile : '='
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
