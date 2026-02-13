define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:c360LeftNavigation
   * @description
   * # c360LeftNavigation
   */
  angular.module('c360App.directives.C360LeftNavigation', [])
    .directive('c360LeftNavigation', ['UserService',function (userService) {
      return {
        templateUrl: './views/directives/leftNavigation.html',
        restrict: 'E',
        scope: { },
        transclude: true,
        replace: true,
        link: function postLink(scope) {
          scope.$on('user_object.update', function () {
            scope.profile = userService.getUserObject();
            scope.status = userService.getUserStatus();
          });
        }
      };
    }]);
});
