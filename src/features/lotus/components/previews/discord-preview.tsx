import { AppIcon } from '../app-icon';
import { DesktopDock } from './desktop-dock';
import {
    AddServer,
    Attachment,
    Author,
    Avatar,
    Channel,
    ChannelGroup,
    Channels,
    Chat,
    Composer,
    Conversation,
    Discord,
    ForestServer,
    Hash,
    Heading,
    LotusServer,
    Message,
    Servers,
    SunsetServer,
    Timestamp,
    User,
} from './discord-preview.styles';

function ServerList() {
    return (
        <Servers>
            <AppIcon name='Discord' src='/lotus/app-icons/discord.png' size={24} />
            <LotusServer />
            <ForestServer />
            <SunsetServer />
            <AddServer>+</AddServer>
        </Servers>
    );
}

function ChannelList() {
    return (
        <Channels>
            <Heading>
                lotus{' '}
                <svg viewBox='0 0 16 16'>
                    <path d='m3 6 5 5 5-5' />
                </svg>
            </Heading>
            <ChannelGroup>text channels</ChannelGroup>
            <Channel>
                <Hash>#</Hash>general
            </Channel>
            <Channel aria-current='true'>
                <Hash>#</Hash>desktops
            </Channel>
            <Channel>
                <Hash>#</Hash>music
            </Channel>
            <ChannelGroup>voice channels</ChannelGroup>
            <Channel>
                <svg viewBox='0 0 16 16'>
                    <path d='M2 6h3l4-3v10l-4-3H2zM11 6q2 2 0 4m2-6q4 4 0 8' />
                </svg>
                lounge
            </Channel>
        </Channels>
    );
}

function DesktopChat() {
    return (
        <Chat>
            <Conversation>
                <Heading>
                    <Hash>#</Hash>desktops
                    <svg viewBox='0 0 16 16'>
                        <path d='M4 2h8M5 2v5l-2 3h10l-2-3V2M8 10v4' />
                    </svg>
                </Heading>
                <Message>
                    <Avatar />
                    <div>
                        <Author>broccoli</Author> <Timestamp>19:42</Timestamp>
                        <div>new setup</div>
                        <Attachment>
                            <DesktopDock compact />
                        </Attachment>
                    </div>
                </Message>
                <Message>
                    <Avatar data-pink='' />
                    <div>
                        <Author data-pink=''>vampirina</Author> <Timestamp>19:43</Timestamp>
                        <div>what dock is that?</div>
                    </div>
                </Message>
            </Conversation>
            <Composer>
                <svg viewBox='0 0 16 16'>
                    <circle cx='8' cy='8' r='7' />
                    <path d='M4 8h8M8 4v8' />
                </svg>
                Message #desktops
                <svg viewBox='0 0 16 16'>
                    <circle cx='8' cy='8' r='7' />
                    <path d='M5 6h1m4 0h1M5 9q3 5 6 0' />
                </svg>
            </Composer>
        </Chat>
    );
}

export function DiscordPreview() {
    return (
        <Discord>
            <ServerList />
            <ChannelList />
            <User>
                <Avatar data-online='' />
                broccoli
            </User>
            <DesktopChat />
        </Discord>
    );
}
