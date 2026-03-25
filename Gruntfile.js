module.exports = function(grunt) {

  // Configuração
  grunt.initConfig({

    // Compilar LESS
    less: {
      development: {
        files: {
          'styles/main.css': 'styles/main.less'
        }
      }
    },

    // Minificar JS
    uglify: {
      dist: {
        files: {
          'dist/app.min.js': ['scripts/app.js']
        }
      }
    }

  });

  // Carregar plugins
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');

  // Tarefa padrão
  grunt.registerTask('default', ['less', 'uglify']);
};