#!/usr/bin/env python3
"""
ManiaSimpleOverlay Setting Tool
Original by 2ky (sky/@s2skky) — Python rewrite by Xc165543337 (@xc165543337)

Replicates the original setting.exe functionality.
Can be compiled to exe with: pyinstaller --onefile setting.py
"""

import json
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(sys.argv[0]))
SETTING_PATH = os.path.join(SCRIPT_DIR, 'setting.json')

DEFAULTS = {
    'left_box': 'star',
    'right_box': 'ur',
    'background': 'gray',
    'subtitle': 'mapper',
    'simple': 'off',
    'l_r': 255, 'l_g': 140, 'l_b': 0,
    'r_r': 0, 'r_g': 191, 'r_b': 255,
}

LEFT_OPTIONS = {'1': 'star', '2': 'acc', '3': 'combo'}
RIGHT_OPTIONS = {'1': 'ur', '2': 'pp'}
BG_OPTIONS = {'1': 'black', '2': 'white', '3': 'gray'}
SUBTITLE_OPTIONS = {'1': 'mapper', '2': 'difficulty'}
SIMPLE_OPTIONS = {'1': 'on', '2': 'off'}


def load_settings():
    try:
        with open(SETTING_PATH, 'r', encoding='utf-8') as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return dict(DEFAULTS)


def save_settings(settings):
    with open(SETTING_PATH, 'w', encoding='utf-8') as f:
        json.dump(settings, f, indent='\t', sort_keys=True)


def read_color(current_r, current_g, current_b):
    print(f'  current: rgb({current_r}, {current_g}, {current_b})')
    print('  enter new RGB values (0-255), or press Enter to keep current')
    r = input(f'  R [{current_r}]: ').strip()
    g = input(f'  G [{current_g}]: ').strip()
    b = input(f'  B [{current_b}]: ').strip()
    return (
        int(r) if r else current_r,
        int(g) if g else current_g,
        int(b) if b else current_b,
    )


def choose(options, current):
    print(f'\n  current: {current}')
    for key, val in options.items():
        marker = ' <--' if val == current else ''
        print(f'  {key}. {val}{marker}')
    choice = input('  choose: ').strip()
    return options.get(choice, current)


def show_summary(s):
    print(f'  "{s["left_box"]}", "{s["right_box"]}", "{s["background"]}", '
          f'"{s["subtitle"]}", "{s["simple"]}"')


def main():
    settings = load_settings()

    print('------------------------------------')
    print('overlay setting - made by 2ky(@s2skky)')
    print('Python rewrite by Xc165543337(@xc165543337)')
    print("!! make sure to enter '6' to save and close !!")
    print('------------------------------------')
    print('current setting : ', end='')
    show_summary(settings)
    print('------------------------------------')

    while True:
        print()
        print('1. left box setting')
        print('2. right box setting')
        print('3. background color')
        print('4. subtitle content')
        print('5. simple mode')
        print('6. left box color (RGB)')
        print('7. right box color (RGB)')
        print('8. save and close')
        print('------------------------------------')
        choice = input('enter choice: ').strip()

        if choice == '1':
            settings['left_box'] = choose(
                LEFT_OPTIONS, settings['left_box'])
        elif choice == '2':
            settings['right_box'] = choose(
                RIGHT_OPTIONS, settings['right_box'])
        elif choice == '3':
            settings['background'] = choose(
                BG_OPTIONS, settings['background'])
        elif choice == '4':
            settings['subtitle'] = choose(
                SUBTITLE_OPTIONS, settings['subtitle'])
        elif choice == '5':
            settings['simple'] = choose(
                SIMPLE_OPTIONS, settings['simple'])
        elif choice == '6':
            r, g, b = read_color(
                settings['l_r'], settings['l_g'], settings['l_b'])
            settings['l_r'], settings['l_g'], settings['l_b'] = r, g, b
        elif choice == '7':
            r, g, b = read_color(
                settings['r_r'], settings['r_g'], settings['r_b'])
            settings['r_r'], settings['r_g'], settings['r_b'] = r, g, b
        elif choice == '8':
            save_settings(settings)
            print('\nsaved! current setting : ', end='')
            show_summary(settings)
            print('closing...')
            break
        else:
            print('  invalid choice, try again')

        print('\nupdated setting : ', end='')
        show_summary(settings)
        print('------------------------------------')


if __name__ == '__main__':
    main()
