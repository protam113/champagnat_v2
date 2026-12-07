'use client';

import React, { useState } from 'react';
//UI components

import {
  Button,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/src/components/ui';

import { Arrows } from '@/src/assets/icons';
import { HistoryColumns } from '@/src/types/types/user/user.colum';
import { HistoryProps } from '@/src/types/types/user/user.prop';
import { formatIpAddress, parseUserAgent } from '@/src/utils';
import { NotiPostError, NotiPostNull } from '../loading';

const formatDateTime = (date: string | Date): string => {
  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

const getTimeDifference = (date: string | Date): string => {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDateTime(date);
};

export const HistoryTable: React.FC<HistoryProps> = ({
  histories,
  isLoading,
  isError,
}) => {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const toggleRow = (sessionId: string) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(sessionId)) {
        newSet.delete(sessionId);
      } else {
        newSet.add(sessionId);
      }
      return newSet;
    });
  };
  return (
    <>
      <div className="border overflow-hidden">
        <div className="overflow-auto max-h-[600px]">
          <Table className="border-main border relative">
            <TableHeader className="bg-table-header text-gray-700 font-bold">
              <TableRow>
                {HistoryColumns.map((col) => (
                  <TableHead key={col.key} className={col.className}>
                    {col.label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="bg-row">
              {isError ? (
                <TableRow>
                  <TableCell
                    colSpan={HistoryColumns.length + 1}
                    className="text-center"
                  >
                    <NotiPostError />
                  </TableCell>
                </TableRow>
              ) : isLoading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Skeleton className="h-4 w-4 rounded" />
                    </TableCell>
                    {HistoryColumns.map((col) => (
                      <TableCell key={col.key} className={col.className}>
                        <Skeleton className="h-4 w-full" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : histories && histories.length > 0 ? (
                histories.map((history) => {
                  const isExpanded = expandedRows.has(history.id.toString());
                  return (
                    <React.Fragment key={history.id}>
                      <TableRow>
                        {HistoryColumns.map((col) => {
                          let cellContent: React.ReactNode = '';

                          if (col.key === 'userId') {
                            cellContent = (
                              <div className="flex flex-col gap-0.5 py-1">
                                <span className="font-semibold text-gray-900 text-sm">
                                  @{history.username || 'Unknown'}
                                </span>
                                <span className="text-gray-500 text-xs font-mono">
                                  {history.user_id}
                                </span>
                              </div>
                            );
                          } else if (col.key === 'device') {
                            cellContent = (
                              <div className="flex flex-col gap-0.5">
                                <span className="text-sm font-medium text-gray-900">
                                  {history.device_name}
                                </span>
                                <span className="text-xs text-gray-500 capitalize">
                                  {history.device_type}
                                </span>
                              </div>
                            );
                          } else if (col.key === 'ipAddress') {
                            const ip = formatIpAddress(history.ip_address);
                            const isLocalhost = ip.includes('127.0.0.1');
                            cellContent = (
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-sm text-gray-900">
                                  {ip}
                                </span>
                                {isLocalhost && (
                                  <span className="text-xs text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                                    Local
                                  </span>
                                )}
                              </div>
                            );
                          } else if (col.key === 'user_agent') {
                            const ua = history.user_agent || '';
                            const { display, isDebugTool } = parseUserAgent(ua);

                            cellContent = (
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-sm ${
                                    isDebugTool
                                      ? 'text-orange-600 font-medium'
                                      : 'text-gray-700'
                                  }`}
                                  title={ua}
                                >
                                  {display}
                                </span>
                                {isDebugTool && (
                                  <span className="text-xs bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded">
                                    API
                                  </span>
                                )}
                              </div>
                            );
                          } else if (col.key === 'status') {
                            const isSuccess = history.status === 'success';
                            cellContent = (
                              <div className="flex justify-center">
                                {isSuccess ? (
                                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Success
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                    Failed
                                  </span>
                                )}
                              </div>
                            );
                          } else if (col.key === 'login_at') {
                            cellContent = (
                              <div className="flex flex-col gap-0.5">
                                <span className="text-sm text-gray-900">
                                  {formatDateTime(history.login_at)}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {getTimeDifference(history.login_at)}
                                </span>
                              </div>
                            );
                          } else if (col.key === 'action') {
                            cellContent = (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => toggleRow(history.id.toString())}
                                className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                              >
                                <Arrows.ArrowDown
                                  className={`w-4 h-4 transition-transform duration-200 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                                {isExpanded ? 'Hide' : 'Details'}
                              </Button>
                            );
                          }

                          return (
                            <TableCell key={col.key} className={col.className}>
                              {cellContent}
                            </TableCell>
                          );
                        })}
                      </TableRow>

                      {/* Expanded Detail Row */}
                      {isExpanded && (
                        <TableRow className="bg-gray-50/50 border-t border-gray-200">
                          <TableCell colSpan={HistoryColumns.length}>
                            <div className="p-6 space-y-4">
                              <div className="flex items-center justify-between mb-4">
                                <h4 className="font-semibold text-gray-900 text-base">
                                  Login History Details
                                </h4>
                                <span className="text-xs text-gray-500 font-mono">
                                  #{history.id}
                                </span>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* User Information */}
                                <div className="space-y-4">
                                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                                    <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                      User Information
                                    </h5>
                                    <div className="space-y-3">
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          Username
                                        </span>
                                        <p className="text-sm font-medium text-gray-900">
                                          @{history.username || 'Unknown'}
                                        </p>
                                      </div>
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          User ID
                                        </span>
                                        <p className="text-xs font-mono text-gray-900 break-all bg-gray-50 p-2 rounded">
                                          {history.user_id}
                                        </p>
                                      </div>
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          Session ID
                                        </span>
                                        <p className="text-xs font-mono text-gray-900 break-all bg-gray-50 p-2 rounded">
                                          {history.session_id}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Device Information */}
                                <div className="space-y-4">
                                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                                    <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                      Device Information
                                    </h5>
                                    <div className="space-y-3">
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          Device Name
                                        </span>
                                        <p className="text-sm font-medium text-gray-900">
                                          {history.device_name}
                                        </p>
                                      </div>
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          Device Type
                                        </span>
                                        <p className="text-sm text-gray-900 capitalize">
                                          {history.device_type}
                                        </p>
                                      </div>
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          Location
                                        </span>
                                        <p className="text-sm text-gray-900">
                                          {history.location || 'Unknown'}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Connection Details */}
                                <div className="space-y-4">
                                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                                    <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                      Connection Details
                                    </h5>
                                    <div className="space-y-3">
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          IP Address
                                        </span>
                                        <p className="text-sm font-mono text-gray-900">
                                          {formatIpAddress(history.ip_address)}
                                        </p>
                                      </div>
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          User Agent
                                        </span>
                                        <p className="text-xs text-gray-900 break-all bg-gray-50 p-2 rounded leading-relaxed">
                                          {history.user_agent || 'Unknown'}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Login Information */}
                                <div className="space-y-4">
                                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                                    <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                      Login Information
                                    </h5>
                                    <div className="space-y-3">
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          Status
                                        </span>
                                        <div className="flex items-center gap-2">
                                          {history.status === 'success' ? (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                                              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                              Successful Login
                                            </span>
                                          ) : (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-red-50 text-red-700 border border-red-200">
                                              <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                              Failed Login
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                      {history.reason && (
                                        <div>
                                          <span className="text-xs text-gray-500 block mb-1">
                                            Reason
                                          </span>
                                          <p className="text-sm text-red-600 bg-red-50 p-2 rounded">
                                            {history.reason}
                                          </p>
                                        </div>
                                      )}
                                      <div>
                                        <span className="text-xs text-gray-500 block mb-1">
                                          Login At
                                        </span>
                                        <p className="text-sm text-gray-900">
                                          {formatDateTime(history.login_at)}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-0.5">
                                          {getTimeDifference(history.login_at)}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={HistoryColumns.length + 1}
                    className="text-center text-gray-500"
                  >
                    <NotiPostNull />
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
};
