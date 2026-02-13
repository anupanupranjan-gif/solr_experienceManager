/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Directive: c360LeftNavigation', function () {

    // load the directive's module
    beforeEach(module('c360App.directives.C360LeftNavigation'));

    var element,
      scope;

    beforeEach(inject(function ($rootScope) {
      scope = $rootScope.$new();
    }));

    it('should make hidden element visible', inject(function ($compile) {
      element = angular.element('<c360-left-navigation></c360-left-navigation>');
      element = $compile(element)(scope);
      expect(element.text()).toBe('this is the c360LeftNavigation directive');
    }));
  });
});
