# frozen_string_literal: true

require "rouge"

module Rouge
  module Lexers
    # Highlights Cherri code in ```cherri fences. Token kinds follow the Cherri macOS app's editor
    # (CherriLanguage.swift) so _sass/custom/custom.scss can give them the app's colors.
    class Cherri < RegexLexer
      title "Cherri"
      desc "The Cherri Siri Shortcuts programming language"
      tag "cherri"
      filenames "*.cherri"

      KEYWORDS = %w[const if else repeat for in menu item action function copy paste enum].freeze
      TYPES = %w[text rawtext number float bool array dictionary variable date qty].freeze
      CONSTANTS = %w[true false ShortcutInput CurrentDate Clipboard Device Ask RepeatItem RepeatIndex].freeze
      DEFINITIONS = %w[
        name color glyph inputs outputs from version mac noinput quickactions stopwith askfor getclipboard
      ].freeze
      PRAGMAS = %w[define question include import ref trigger].freeze

      state :whitespace do
        rule %r/\s+/, Text::Whitespace
        rule %r(//.*$), Comment::Single
        rule %r(/\*.*?\*/)m, Comment::Multiline
      end

      state :strings do
        rule %r/"(?:\\.|[^"\\])*"/, Str::Double
        rule %r/'(?:\\.|[^'\\])*'/, Str::Single
      end

      state :root do
        mixin :whitespace
        mixin :strings

        rule %r/##{Regexp.union(PRAGMAS)}\b/, Comment::Preproc, :pragma
        # App intent references in action definitions, like #Notes.OpenNoteLinkAction
        rule %r/#[A-Za-z_][\w.]*/, Name
        rule %r/@[A-Za-z_]\w*/, Name::Variable
        rule %r/\d+\.\d+/, Num::Float
        rule %r/\d+/, Num::Integer
        rule %r/[A-Za-z_]\w*(?=\()/, Name::Function

        rule %r/[A-Za-z_]\w*/ do |match|
          word = match[0]
          if KEYWORDS.include?(word) || word == "nil"
            token Keyword
          elsif TYPES.include?(word)
            token Keyword::Type
          elsif CONSTANTS.include?(word)
            token Keyword::Constant
          else
            token Name
          end
        end

        rule %r{[-+*/%]=|[=!<>]=|<>|&&|\|\||\.\.\.|[-+*/%=<>!]}, Operator
        rule %r/[(){}\[\],.:?&]/, Punctuation
      end

      # The rest of a pragma line, where definition words like color and glyph are highlighted.
      state :pragma do
        rule %r/\n/, Text::Whitespace, :pop!
        rule %r/[ \t]+/, Text::Whitespace
        mixin :strings

        rule %r/[A-Za-z_]\w*/ do |match|
          token DEFINITIONS.include?(match[0]) ? Name::Attribute : Name
        end

        rule %r/\d+/, Num::Integer
        rule %r/[^\s"'\w]+/, Punctuation
      end
    end
  end
end
