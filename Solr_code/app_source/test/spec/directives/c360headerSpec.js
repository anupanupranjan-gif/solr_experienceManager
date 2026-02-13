/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Directive: c360Header', function () {

    // load the directive's module
    beforeEach(module('c360App.directives.C360Header'));

    var element,
      scope;

    beforeEach(inject(function ($rootScope) {
      scope = $rootScope.$new();
    }));

    it('should make hidden element visible', inject(function ($compile) {
      element = angular.element('<c360-header></c360-header>');
      element = $compile(element)(scope);
      expect(element.text()).toBe('this is the c360Header directive');
    }));
  });
});
