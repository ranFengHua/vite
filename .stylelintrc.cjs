module.exports = {
    extends: [
       "stylelint-config-standard-scss",
    	"stylelint-config-recommended-vue/scss",
        {
            "rules": {
                "scss/double-slash-comment-whitespace-inside": "never",
                "no-empty-source": null
            }
        }
    ]
}
